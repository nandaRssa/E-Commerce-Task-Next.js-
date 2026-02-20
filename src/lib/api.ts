import { Product } from "@/types";

export const api = {
  products: {
    all: async (): Promise<Product[]> => {
      const res = await fetch("https://fakestoreapi.com/products", {
        next: { revalidate: 3600 },
      });
      if (!res.ok) throw new Error("Failed to fetch products");
      return res.json();
    },
    byId: async (id: string): Promise<Product> => {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`);
      if (!res.ok) throw new Error("Product not found");
      return res.json();
    },
  },
};
