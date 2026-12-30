/**
 * ============================================================
 * LUGARES (EDITA ESTE ARCHIVO)
 * ============================================================
 * Este archivo es la fuente de datos de los lugares del mapa.
 * Para agregar, editar o eliminar un lugar, solo modifica este archivo.
 *
 * CÓMO AGREGAR UN LUGAR
 * 1. Copia un bloque completo { ... }, y pégalo dentro de la lista.
 * 2. Cambia los valores por la información real.
 * 3. Guarda el archivo y recarga la página.
 *
 * CAMPOS
 * - title  (texto):  Nombre del lugar.
 * - date   (texto):  Fecha en formato ISO "AAAA-MM-DD" (ejemplo: "2024-03-15").
 *                    Déjalo como "" si no quieres mostrar una fecha.
 * - lat    (número): Latitud (coordenada).
 * - lng    (número): Longitud (coordenada).
 * - emoji  (texto):  Un emoji corto para el marcador (ejemplo: "☕").
 * - memory (texto):  El recuerdo o la historia de ese lugar.
 * - photo  (texto):  Ruta relativa a una foto dentro de assets/
 *                    (ejemplo: "assets/foto.jpg"). Déjalo como "" para
 *                    mostrar el emoji en lugar de foto.
 *
 * CÓMO OBTENER COORDENADAS (lat, lng)
 * 1. Abre Google Maps y busca el lugar.
 * 2. Haz clic con el botón derecho sobre el punto exacto.
 * 3. Selecciona "¿Qué hay aquí?" o haz clic en las coordenadas que
 *    aparecen en la parte superior del menú para copiarlas.
 * 4. Pega los valores aquí: el primero es lat y el segundo es lng.
 *    Ejemplo: lat: 19.4326, lng: -99.1332
 *
 * ORDEN
 * - La ruta del mapa conecta los lugares en el orden en que aparecen en
 *   esta lista. Se recomienda mantenerlos en orden cronológico.
 *
 * CÓMO ELIMINAR UN LUGAR
 * - Borra todo su bloque { ... }, (incluida la coma final si aplica).
 */

window.PLACES = [
  {
    title: "Café donde nos conocimos (ejemplo)",
    date: "2024-03-15",
    lat: 19.4326,
    lng: -99.1332,
    emoji: "☕",
    memory: "Reemplaza este texto por el recuerdo real de ese día. Aquí puedes escribir qué pasó, qué sentiste o cualquier detalle que quieras guardar.",
    photo: ""
  },
  {
    title: "Nuestra primera cita (ejemplo)",
    date: "2024-04-02",
    lat: 19.4270,
    lng: -99.1677,
    emoji: "💖",
    memory: "Un ejemplo de otro momento especial. Cambia el lugar, la fecha y la historia para que coincidan con la suya.",
    photo: ""
  },
  {
    title: "Paseo inolvidable (ejemplo)",
    date: "2024-05-20",
    lat: 19.4204,
    lng: -99.1819,
    emoji: "🌳",
    memory: "Este es un tercer ejemplo para mostrar cómo se ve la ruta en el mapa. Puedes agregar más lugares o borrar los que no necesites.",
    photo: ""
  }
];
