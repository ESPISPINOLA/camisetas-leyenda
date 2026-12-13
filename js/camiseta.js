/* ------------------------------------------------------------
   camiseta.js
   Devuelve el HTML con la foto de la camiseta (carpeta img/).
   El nombre del archivo viene en el campo "foto" del JSON.
   Se usa tanto en index.html como en detalle.html.
   ------------------------------------------------------------ */

function dibujarCamiseta(c, sufijo) {
  return '<img class="camiseta-foto" src="img/' + c.foto + '" alt="Camiseta del ' + c.equipo + ' ' + c.temporada + ', dorsal de ' + c.jugador + '">';
}
