import express, { type Request, type Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import prisma from "../prisma-client.js";
import controller from "../middleware/general.controller.js";
const router = express.Router();

interface AuthRequest extends Request {
  userId?: string;
}

// Get current user/me
router.get("/me", controller, async (req: AuthRequest, res: Response) => {
  const { userId } = req;

  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },

      select: {
        id: true,
        fullName: true,
        email: true,
      },
    });
    res.status(200).json({ user });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Register User
router.post("/register", async (req: Request, res: Response) => {
  const { fullName, email, password } = req.body;

  try {
    // Hash user's password and insert user
    const hashedPassword = await bcrypt.hash(password, 8);
    const user = await prisma.user.create({
      data: { fullName, email, password: hashedPassword },
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
      },
    });

    // Generate a json webtoken for user after registration
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET_KEY!, {
      expiresIn: "24h",
    });

    console.log(token);
    res
      .status(201)
      .json({ message: "User registered successfully!", token, data: user });
  } catch (error: any) {
    if (error.code === "P2002") {
      return res
        .status(400)
        .json({ message: "user with email already exists" });
    }
    res.status(500).json({ error: error.message });
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });

    if (!user) return res.status(400).json({ message: "User does not exist" });

    const correctPassword = await bcrypt.compare(password, user.password);

    if (!correctPassword)
      return res.status(400).json({ message: "Invalid password" });

    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET_KEY!, {
      expiresIn: "24h",
    });

    res.status(200).json({ message: "Login successfull", token, user });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
