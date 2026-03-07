import { centsToDollars } from "../scripts/utils/money.js";
import { cart } from "./cart-class.js";

class Orders {
  #localStorageKey;
  orderItems;

  constructor(localStorageKey) {
    this.#localStorageKey = localStorageKey;
    this.#loadFromStorage();
  }

  addOrder(order) {
    this.orderItems.unshift(order);
    this.#saveToStorage();
    cart.clearCart();
  }

  #saveToStorage() {
    localStorage.setItem(this.#localStorageKey, JSON.stringify(this.orderItems));
  }

  #loadFromStorage() {
    this.orderItems = JSON.parse(localStorage.getItem(this.#localStorageKey)) || [];
  }

  calculateTotalCost(order) {
    return centsToDollars(order.totalCostCents);
  }
}

const orders = new Orders('orders');
export default orders;