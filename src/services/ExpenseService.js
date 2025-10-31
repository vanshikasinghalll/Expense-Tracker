/**
 * ExpenseService handles CRUD operations for expenses using localStorage.
 * Each expense has: id, amount (number), category (string), date (ISO), note (optional string).
 */
export class ExpenseService {
  /**
   * Initialize any global storage values.
   */
  static initialize() {
    if (!localStorage.getItem('expenses')) {
      localStorage.setItem('expenses', JSON.stringify([]));
    }
  }

  /**
   * @param {string} storageKey - localStorage key for expenses
   */
  constructor(storageKey = 'expenses') {
    this.storageKey = storageKey;
  }

  /**
   * Get all expenses.
   * @returns {Array}
   */
  getAll() {
    try {
      const raw = localStorage.getItem(this.storageKey) || '[]';
      const list = JSON.parse(raw);
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  /**
   * Save the full list to storage.
   * @param {Array} expenses
   */
  saveAll(expenses) {
    localStorage.setItem(this.storageKey, JSON.stringify(expenses));
  }

  /**
   * Add a new expense.
   * @param {{amount:number, category:string, date:string, note?:string}} expense
   * @returns {Object}
   */
  add(expense) {
    const all = this.getAll();
    const newExpense = {
      id: crypto.randomUUID(),
      ...expense
    };
    all.push(newExpense);
    this.saveAll(all);
    return newExpense;
  }

  /**
   * Delete an expense by id.
   * @param {string} id
   */
  remove(id) {
    const all = this.getAll();
    const next = all.filter((e) => e.id !== id);
    this.saveAll(next);
  }

  /**
   * Filter expenses by optional category and date range.
   * @param {{category?:string, from?:string, to?:string}} filters
   * @returns {Array}
   */
  filter(filters = {}) {
    const { category, from, to } = filters;
    const all = this.getAll();
    const fromTime = from ? new Date(from).getTime() : Number.NEGATIVE_INFINITY;
    const toTime = to ? new Date(to).getTime() : Number.POSITIVE_INFINITY;
    return all.filter((e) => {
      const t = new Date(e.date).getTime();
      const matchCat = category ? e.category === category : true;
      const matchFrom = t >= fromTime;
      const matchTo = t <= toTime;
      return matchCat && matchFrom && matchTo;
    });
  }

  /**
   * Get totals per category.
   * @param {Array} list - list of expenses to summarize
   * @returns {Record<string, number>}
   */
  totalsByCategory(list) {
    return list.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + Number(e.amount || 0);
      return acc;
    }, {});
  }
}


