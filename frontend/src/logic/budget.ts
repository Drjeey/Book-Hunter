export type Priority = 'must' | 'want' | 'maybe'
export type PricedItem = { id: string; priceCents: number | null; priority: Priority }

// A higher priority always outweighs any number of lower ones (a visit holds at most 100 books).
const weight: Record<Priority, number> = { must: 1_000_000, want: 1_000, maybe: 1 }

export function totals(items: PricedItem[], budgetCents: number | null) {
  const spent = items.reduce((sum, item) => sum + (item.priceCents ?? 0), 0)
  return {
    spent,
    unpriced: items.filter((item) => item.priceCents === null).length,
    remaining: budgetCents === null ? null : budgetCents - spent,
  }
}

/** The best set of priced books that fits the budget: priorities first, then more books, then less money. */
export function pickWithinBudget(items: PricedItem[], budgetCents: number) {
  type Plan = { cost: number; value: number; count: number; ids: string[] }
  const better = (a: Plan, b: Plan) => a.value - b.value || a.count - b.count || b.cost - a.cost
  let plans: Plan[] = [{ cost: 0, value: 0, count: 0, ids: [] }]
  for (const item of items) {
    const price = item.priceCents
    if (price === null || price > budgetCents) continue
    const extended = plans.filter((plan) => plan.cost + price <= budgetCents).map((plan) => ({
      cost: plan.cost + price, value: plan.value + weight[item.priority], count: plan.count + 1, ids: [...plan.ids, item.id],
    }))
    const sorted = [...plans, ...extended].sort((a, b) => a.cost - b.cost || better(b, a))
    plans = []
    for (const plan of sorted) if (!plans.length || better(plan, plans[plans.length - 1]) > 0) plans.push(plan)
    if (plans.length > 4000) plans = plans.slice(-4000)
  }
  const best = plans.reduce((top, plan) => better(plan, top) > 0 ? plan : top)
  return { ids: best.ids, cost: best.cost }
}

export function parsePrice(text: string): number | null {
  const cleaned = text.replace(/[,\s]/g, '')
  if (!/^\d{1,7}(\.\d{0,2})?$/.test(cleaned)) return null
  return Math.round(Number(cleaned) * 100)
}
