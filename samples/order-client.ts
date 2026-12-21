/** Order states returned by the orders API. */
export enum Status {
  New = "NEW",
  Paid = "PAID",
  Shipped = "SHIPPED",
  Cancelled = "CANCELLED",
}

export interface OrderView {
  readonly id: number;
  readonly label: string;
  readonly state: "waiting" | "in progress" | "closed";
}

type Page<T> = { items: T[]; total: number };

export class OrderClient {
  private readonly cache = new Map<number, OrderView>();

  constructor(private readonly baseUrl: string, private readonly pageSize = 20) {}

  async find(id: number): Promise<OrderView | undefined> {
    if (this.cache.has(id)) return this.cache.get(id);

    const response = await fetch(`${this.baseUrl}/api/orders/${id}`);
    if (response.status === 404) return undefined;

    const order = (await response.json()) as OrderView;
    this.cache.set(id, order);
    return order;
  }

  async list(status?: Status): Promise<OrderView[]> {
    const query = new URLSearchParams({ limit: String(this.pageSize) });
    if (status) query.set("status", status);
    const response = await fetch(`${this.baseUrl}/api/orders?${query}`);
    const page = (await response.json()) as Page<OrderView>;
    return page.items.filter((order) => order.state !== "closed");
  }
}
