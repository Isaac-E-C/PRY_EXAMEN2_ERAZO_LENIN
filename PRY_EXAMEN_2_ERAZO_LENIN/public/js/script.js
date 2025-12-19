
let tareas = [
    { titulo: "Matemáticas", estado: true },
    {titulo: "Programación Web", estado: true},
    {titulo: "Ingeniería de Requisitos",estado: false},
        { titulo: "Matemáticas", estado: true },
    {titulo: "Programación Web", estado: true},
    {titulo: "Ingeniería de Requisitos",estado: false}
];


function mostrarTareas() {
    let tabla = document.getElementById("txtTabla");

    tareas.forEach(tarea => {
        let fila = document.createElement("tr");

        let txtTitulos = document.createElement("td");
        txtTitulos.textContent = tarea.titulo;

        let txtEstado = document.createElement("td");
        txtEstado.textContent = tarea.estado ? "Completada" : "Pendiente";

        fila.appendChild(txtTitulos);
        fila.appendChild(txtEstado);
        tabla.appendChild(fila);
    });
}


function contarPendientes() {
    let contador = 0;

    tareas.forEach(tarea => {
        if (tarea.estado == false) {
            contador++;
        }
    });

    return contador;
}

function contarCompletadas() {
    let contador = 0;

    tareas.forEach(tarea => {
        if (tarea.estado == true) {
            contador++;
        }
    });

    return contador;
}

document.getElementById("btn_contar").addEventListener("click", function () {
    let completadas = contarCompletadas();
    let pendientes = contarPendientes();

    document.getElementById("txtResultado").textContent =
        "Tareas completadas: " + completadas + "  Tareas pendientes: " + pendientes;
});


mostrarTareas();


