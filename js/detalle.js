/* ------------------------------------------------------------
   detalle.js  (página de detalle de cada camiseta)
   - Lee de localStorage cuál es la camiseta elegida
   - Carga data/camisetas.json con AJAX
   - Pinta la ficha, la historia, las curiosidades y las fuentes
   - Permite pasar a la camiseta anterior o siguiente
   ------------------------------------------------------------ */

$(document).ready(function() {

    $.ajax({
        url: "data/camisetas.json",
        type: "GET",
        dataType: "json",
        success: function(datos) {

            // Si no hay ninguna camiseta guardada, se muestra la primera
            let idElegida = localStorage.getItem("camisetaId");
            let posicion = 0;
            let total = 0;
            for (const x of datos) {
                if (x.id == idElegida) {
                    posicion = total;
                }
                total = total + 1;
            }

            // Camiseta elegida y sus vecinas (la lista es circular)
            const c = datos[posicion];
            let anterior = datos[total - 1];
            if (posicion > 0) {
                anterior = datos[posicion - 1];
            }
            let siguiente = datos[0];
            if (posicion < total - 1) {
                siguiente = datos[posicion + 1];
            }

            $("title").html(c.nombre + " | Camisetas de Leyenda");

            let html = "";

            // Columna izquierda: dibujo y navegación
            html += '<div class="row g-4">';
            html += '<div class="col-12 col-lg-5">';
            html += '<div class="detalle-dibujo">' + dibujarCamiseta(c, "detalle") + '</div>';
            html += '<div class="detalle-nav">';
            html += '<a id="btnAnterior" class="btn btn-outline-danger" href="detalle.html">&larr; ' + anterior.equipo + '</a>';
            html += '<a id="btnSiguiente" class="btn btn-outline-danger" href="detalle.html">' + siguiente.equipo + ' &rarr;</a>';
            html += '</div>';
            html += '</div>';

            // Columna derecha: textos
            html += '<div class="col-12 col-lg-7">';
            html += '<span class="etiqueta">' + c.tipo + '</span>';
            html += '<h1 class="detalle-titulo">' + c.nombre + '</h1>';
            html += '<p class="detalle-resumen">' + c.resumen + '</p>';

            // Ficha técnica en una tabla
            html += '<h2>Ficha técnica</h2>';
            html += '<table class="table table-bordered ficha">';
            html += '<tbody>';
            html += '<tr><th>Equipo</th><td>' + c.equipo + '</td></tr>';
            html += '<tr><th>Temporada</th><td>' + c.temporada + '</td></tr>';
            html += '<tr><th>Marca</th><td>' + c.marca + '</td></tr>';
            html += '<tr><th>Patrocinador</th><td>' + c.patrocinador + '</td></tr>';
            html += '<tr><th>Colores</th><td>' + c.colores + '</td></tr>';
            html += '<tr><th>Jugador asociado</th><td>' + c.jugador + ' (n.º ' + c.numero + ')</td></tr>';
            html += '</tbody>';
            html += '</table>';

            // Historia
            html += '<h2>La historia</h2>';
            for (const parrafo of c.historia) {
                html += '<p>' + parrafo + '</p>';
            }

            // Curiosidades
            html += '<h2>Curiosidades</h2>';
            html += '<ul class="curiosidades">';
            for (const dato of c.curiosidades) {
                html += '<li>' + dato + '</li>';
            }
            html += '</ul>';

            // Fuentes
            html += '<h2>Fuentes consultadas</h2>';
            html += '<ul class="fuentes">';
            for (const f of c.fuentes) {
                html += '<li><a href="' + f.url + '" target="_blank" title="Abrir fuente en una pestaña nueva">' + f.titulo + '</a></li>';
            }
            html += '</ul>';
            html += '</div>';
            html += '</div>';

            $("#detalle").html(html);

            // Al pulsar anterior o siguiente guardamos la nueva camiseta y se recarga la página
            $("#btnAnterior").click(function() {
                localStorage.setItem("camisetaId", anterior.id);
            });
            $("#btnSiguiente").click(function() {
                localStorage.setItem("camisetaId", siguiente.id);
            });
        },
        error: function() {
            $("#detalle").html('<p>No se han podido cargar los datos. Abre la web desde un servidor (por ejemplo GitHub Pages) y no directamente desde el archivo.</p>');
        }
    });
});
