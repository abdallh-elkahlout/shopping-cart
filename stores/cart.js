import { defineStore } from "pinia";
import productsData from "~/data";

export const useCartStore = defineStore("cart", {
  state: () => ({
    cart: [],
  }),
  getters: {
    formattedCart: (state) => {
      const cartMap = new Map();
      state.cart.forEach((product) => {
        if (cartMap.has(product.id)) {
          cartMap.get(product.id).quantity++;
        } else {
          cartMap.set(product.id, { ...product, quantity: 1 });
        }
      });
      return Array.from(cartMap.values());
    },
    total: (state) => {
      return state.cart.reduce((sum, product) => sum + product.price, 0);
    },
  },
  actions: {
    add(id) {
      this.cart.push(productsData.find((product) => product.id === id));
    },
    checkout() {
      this.cart = [];
    },
    remove(id) {
      const index = this.cart.findIndex((product) => product.id === id);
      if (index !== -1) {
        this.cart.splice(index, 1);
      }
    },
    removeProduct(id) {
      this.cart = this.cart.filter((product) => product.id !== id);
    },
  },
});
