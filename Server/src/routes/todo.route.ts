import express, { type Request, type Response } from "express";
import prisma from "../prisma-client.js";

const router = express.Router();

interface AuthRequest extends Request {
  userId?: any;
}

// Get all todos
router.get("/", async (req: AuthRequest, res) => {
  const { userId } = req;

  const todos = await prisma.todo.findMany({
    where: {
      userId: userId,
    },
  });

  res.status(200).json({ data: todos });
});

// Add a todo
router.post("/", async (req: AuthRequest, res: Response) => {
  const { task } = req.body;
  const { userId } = req;

  if (!userId) return res.status(401).json({ message: "Unauthorized!" });

  try {
    const todo = await prisma.todo.create({
      data: {
        todo: task,
        userId,
      },
    });
    res.status(201).json({ message: "Task created!", todo, userId });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

// Update a todo
router.put("/:id", async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { userId } = req;
  const { completed } = req.body;

  try {
    const updatedTodo = await prisma.todo.update({
      where: {
        id: id,
      },

      data: {
        completed: !!completed,
        userId,
      },
    });
    res.status(201).json({ message: "Task completed!", updatedTodo });
  } catch (error: any) {
    res.status(500).json({ errr: error.message });
  }
});

// Delete todo
router.delete("/:id", async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  try {
    await prisma.todo.delete({
      where: {
        id: id,
      },
    });

    res.status(203).json({ message: "Task deleted" });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
