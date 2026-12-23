import { Router } from "express";
import { AuthedRequest } from "../auth";
import { TransactionRepository } from "../repositories/transactions";
import { summarizeSpending } from "../services/spending";
import { transactionBulkSchema, transactionSchema } from "../validation";

export function transactionRoutes(transactions: TransactionRepository) {
  const router = Router();

  router.get("/", (req: AuthedRequest, res) => {
    const rows = transactions.findByUserId(req.user!.id);
    return res.json({ transactions: rows, summary: summarizeSpending(rows) });
  });

  router.post("/", (req: AuthedRequest, res) => {
    const parsed = transactionSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid transaction", details: parsed.error.flatten() });
    const transaction = transactions.create(req.user!.id, parsed.data);
    return res.status(201).json({ transaction });
  });

  router.post("/bulk", (req: AuthedRequest, res) => {
    const parsed = transactionBulkSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid transactions", details: parsed.error.flatten() });
    const rows = transactions.bulkCreate(req.user!.id, parsed.data.transactions);
    return res.status(201).json({ transactions: rows, summary: summarizeSpending(rows) });
  });

  router.delete("/:id", (req: AuthedRequest, res) => {
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id) || id < 1) return res.status(400).json({ error: "Invalid transaction id" });

    const deleted = transactions.deleteByIdForUser(id, req.user!.id);
    if (!deleted) return res.status(404).json({ error: "Transaction not found" });
    return res.status(204).send();
  });

  return router;
}
