/* ------------------------------------------------------------
   main.js  (página principal)
   - Carga las camisetas desde data/camisetas.json con AJAX
   - Las pinta como tarjetas
   - Filtra por clubes o selecciones
   - Guarda en localStorage qué camiseta se abre
   ------------------------------------------------------------ */

$(document).ready(function() {

    let camisetas = [];   // aquí se guardan todas las camisetas cargadas
    const textoPista = "Pasa el ratón por una camiseta para ver de qué va.";

    // Pinta las camisetas como tarjetas dentro de #lista.
    // tipo puede ser "Todas", "Club" o "Selección"
    function pintar(tipo) {
        $("#lista").empty();

        let mostradas = 0;
        let total = 0;

        $.each(camisetas, function(indice, c) {
            total = total + 1;
            if (tipo != "Todas" && c.tipo != tipo) {
                return;
            }
            mostradas = mostradas + 1;

            $("#lista").append(
                '<div class="col-12 col-sm-6 col-xl-3">' +
                    '<a id="camiseta-' + c.id + '" class="tarjeta" href="detalle.html">' +
                        '<div class="tarjeta-dibujo">' + dibujarCamiseta(c, "lista") + '</div>' +
                        '<div class="tarjeta-texto">' +
                            '<span class="etiqueta">' + c.tipo + '</span>' +
                            '<h3>' + c.equipo + '</h3>' +
                            '<p class="temporada">' + c.temporada + '</p>' +
                            '<p class="marca-patro">' + c.marca + '</p>' +
                            '<span class="ver-mas">Ver historia &rarr;</span>' +
                        '</div>' +
                    '</a>' +
                '</div>'
            );

            // Al hacer clic guardamos qué camiseta se quiere ver en la página de detalle
            $("#camiseta-" + c.id).click(function() {
                localStorage.setItem("camisetaId", c.id);
            });

            // Al pasar el ratón mostramos un resumen arriba
            $("#camiseta-" + c.id).mouseenter(function() {
                $("#pista").html("<strong>" + c.nombre + ".</strong> " + c.resumen);
            });
            $("#camiseta-" + c.id).mouseleave(function() {
                $("#pista").html(textoPista);
            });
        });

        $("#contador").html("Mostrando " + mostradas + " de " + total + " camisetas");
    }

    // Si el usuario ya abrió una camiseta, se lo recordamos
    function mostrarUltimaVista() {
        const guardada = localStorage.getItem("camisetaId");
        if (guardada == null) {
            return;
        }
        for (const c of camisetas) {
            if (c.id == guardada) {
                $("#ultima").html('Última camiseta que viste: <a id="enlaceUltima" href="detalle.html">' + c.nombre + '</a>');
                $("#enlaceUltima").click(function() {
                    localStorage.setItem("camisetaId", c.id);
                });
            }
        }
    }

    // Carga de datos con AJAX
    $.ajax({
        url: "data/camisetas.json",
        type: "GET",
        dataType: "json",
        success: function(datos) {
            camisetas = datos;
            pintar("Todas");
            mostrarUltimaVista();
        },
        error: function() {
            $("#lista").html('<p class="col-12">No se han podido cargar las camisetas. Abre la web desde un servidor (por ejemplo GitHub Pages) y no directamente desde el archivo.</p>');
        }
    });

    // Filtros
    $("#fTodas").click(function() {
        pintar("Todas");
    });
    $("#fClubes").click(function() {
        pintar("Club");
    });
    $("#fSelecciones").click(function() {
        pintar("Selección");
    });

    // Peticiones de camisetas: se muestran debajo del formulario
    $("#btnPedir").click(function() {
        const nombre = $("#pedidoNombre").val();
        const texto = $("#pedidoTexto").val();
        if (nombre == "" || texto == "") {
            $("#pedidoGracias").html("");
            $("#pedidoAviso").html("Escribe tu nombre y la camiseta que quieres ver.");
        } else {
            $("#pedidoAviso").html("");
            $("#pedidoGracias").html("&iexcl;Gracias por tu petición, " + nombre + "! La tendremos en cuenta.");
            $("#sinPedidos").html("");
            $("#listaPedidos").append('<div class="pedido"><strong>' + nombre + '</strong> pide: ' + texto + '</div>');
            $("#pedidoNombre").val("");
            $("#pedidoTexto").val("");
        }
    });
});
