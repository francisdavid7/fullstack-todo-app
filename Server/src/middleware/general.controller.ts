import { type Response, type NextFunction } from "express";
import jwt from "jsonwebtoken";

const controller = (req: any, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader)
    return res.status(401).json({ message: "No token provided" });

  const token = authHeader.split(" ")[1];

  jwt.verify(token, process.env.JWT_SECRET_KEY!, (err: any, decoded: any) => {
    if (err) return res.status(400).json({ message: "No token" });

    req.userId = decoded.userId;
  });

  next();
};

export default controller;
