const API_URL = "http://localhost:3000/tareas"

const form = document.getElementById("formTarea")
const input = document.getElementById("titulo")
const lista = document.getElementById("listaTareas")

// CARGAR TAREAS
const cargarTareas = async () => {
  const res = await fetch(API_URL)
  const tareas = await res.json()

  lista.innerHTML = ""

  tareas.forEach(tarea => {
    const li = document.createElement("li")
    li.textContent = tarea.titulo

    const btn = document.createElement("button")
    btn.textContent = "X"
    btn.classList.add("eliminar")

    btn.addEventListener("click", () => eliminarTarea(tarea.id))

    li.appendChild(btn)
    lista.appendChild(li)
  })
}

// CREAR TAREA
form.addEventListener("submit", async (e) => {
  e.preventDefault()

  const titulo = input.value

  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ titulo })
  })

  input.value = ""
  cargarTareas()
})

// ELIMINAR TAREA
const eliminarTarea = async (id) => {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  })

  cargarTareas()
}

// INICIAL
cargarTareas()
