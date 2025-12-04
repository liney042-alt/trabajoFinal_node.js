import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/*  CREAR */
export const crearTarea = async (req, res) => {
  try {
    const { titulo } = req.body;

    const nuevaTarea = await prisma.tarea.create({
      data: { titulo }
    });

    res.json(nuevaTarea);
  } catch (error) {
    res.status(500).json({ error: "Error al crear tarea" });
  }
};

/* OBTENER TODAS */
export const obtenerTareas = async (req, res) => {
  try {
    const tareas = await prisma.tarea.findMany();
    res.json(tareas);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener tareas" });
  }
};

/* ACTUALIZAR */
export const actualizarTarea = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { titulo, completada } = req.body;

    const tarea = await prisma.tarea.update({
      where: { id },
      data: { titulo, completada }
    });

    res.json(tarea);
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar tarea" });
  }
};

/*  ELIMINAR */
export const eliminarTarea = async (req, res) => {
  try {
    const id = Number(req.params.id);

    await prisma.tarea.delete({
      where: { id }
    });

    res.json({ mensaje: "Tarea eliminada ✅" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar tarea" });
  }
};
