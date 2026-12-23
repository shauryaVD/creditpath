import { Router } from "express";
import { ZodError } from "zod";
import { comparePassword, createDemoToken, hashPassword, publicUser } from "../auth";
import { UserRepository } from "../repositories/users";
import { loginSchema, signupSchema } from "../validation";

export function authRoutes(users: UserRepository) {
  const router = Router();

  router.post("/signup", async (req, res) => {
    try {
      const input = signupSchema.parse(req.body);
      if (users.findByEmail(input.email)) return res.status(409).json({ error: "Email already exists" });

      const user = users.create({
        name: input.name,
        email: input.email,
        passwordHash: await hashPassword(input.password),
        role: "user"
      });

      if (!user) return res.status(500).json({ error: "Unable to create user" });
      return res.status(201).json({ user: publicUser(user), token: createDemoToken(user.id) });
    } catch (error) {
      return handleError(error, res);
    }
  });

  router.post("/login", async (req, res) => {
    try {
      const input = loginSchema.parse(req.body);
      const user = users.findByEmail(input.email);
      if (!user || !(await comparePassword(input.password, user.passwordHash))) {
        return res.status(401).json({ error: "Invalid email or password" });
      }
      return res.json({ user: publicUser(user), token: createDemoToken(user.id) });
    } catch (error) {
      return handleError(error, res);
    }
  });

  return router;
}

function handleError(error: unknown, res: any) {
  if (error instanceof ZodError) return res.status(400).json({ error: "Invalid request", details: error.flatten() });
  return res.status(500).json({ error: "Unexpected auth error" });
}
