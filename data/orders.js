class Order {
  #localStorageKey;
  #orderItems;

  constructor(localStorageKey) {
    this.#localStorageKey = localStorageKey;
    this.#loadFromStorage();
  }

  addOrder(order) {
    this.#orderItems.unshift(order);
    this.#saveToStorage();
  }

  #saveToStorage() {
    localStorage.setItem(this.#localStorageKey, JSON.stringify(this.#orderItems));
  }

  #loadFromStorage() {
    this.#orderItems = JSON.parse(localStorage.getItem(this.#localStorageKey)) || [];
  }
}

const orders = new Order('orders');
export default orders;