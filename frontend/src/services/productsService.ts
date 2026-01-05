import { api } from "./api";
import type { Product } from "../models/Product";

export const productsService = {
  getAll: () => api<Product[]>("/api/products"),
  getOne: (id: string) => api<Product>(`/api/products/${id}`),

  create: (p: Product) =>
    api<Product>("/api/products", { method: "POST", body: JSON.stringify(p) }),

  update: (id: string, patch: Partial<Product>) =>
    api<Product>(`/api/products/${id}`, {
      method: "PUT",
      body: JSON.stringify(patch),
    }),

  remove: (id: string) =>
    api<{ ok: boolean; removed: Product }>(`/api/products/${id}`, {
      method: "DELETE",
    }),
};
