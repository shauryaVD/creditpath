import { DbClient } from "../db";
import { SpendingCategory, Transaction } from "../types";

const mapTransaction = (row: any): Transaction => ({
  id: row.id,
  userId: row.user_id,
  date: row.date,
  merchant: row.merchant,
  category: row.category,
  amount: row.amount,
  createdAt: row.created_at
});

export class TransactionRepository {
  constructor(private readonly db: DbClient) {}

  create(userId: number, input: { date: string; merchant: string; category: SpendingCategory; amount: number }) {
    const result = this.db
      .prepare("INSERT INTO transactions (user_id, date, merchant, category, amount) VALUES (?, ?, ?, ?, ?)")
      .run(userId, input.date, input.merchant, input.category, input.amount);
    return this.findById(Number(result.lastInsertRowid));
  }

  bulkCreate(userId: number, rows: Array<{ date: string; merchant: string; category: SpendingCategory; amount: number }>) {
    const insert = this.db.prepare(
      "INSERT INTO transactions (user_id, date, merchant, category, amount) VALUES (?, ?, ?, ?, ?)"
    );
    const run = this.db.transaction((items: typeof rows) => {
      for (const item of items) insert.run(userId, item.date, item.merchant, item.category, item.amount);
    });
    run(rows);
    return this.findByUserId(userId);
  }

  findById(id: number): Transaction | null {
    const row = this.db.prepare("SELECT * FROM transactions WHERE id = ?").get(id);
    return row ? mapTransaction(row) : null;
  }

  findByUserId(userId: number): Transaction[] {
    return this.db
      .prepare("SELECT * FROM transactions WHERE user_id = ? ORDER BY date DESC, id DESC")
      .all(userId)
      .map(mapTransaction);
  }

  deleteByIdForUser(id: number, userId: number) {
    const result = this.db.prepare("DELETE FROM transactions WHERE id = ? AND user_id = ?").run(id, userId);
    return result.changes > 0;
  }

  all(): Transaction[] {
    return this.db.prepare("SELECT * FROM transactions").all().map(mapTransaction);
  }

  count() {
    const row = this.db.prepare("SELECT COUNT(*) as count FROM transactions").get() as { count: number };
    return Number(row.count);
  }
}
