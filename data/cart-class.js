import { getDeliveryOption } from "./deliveryOptions.js";

class Cart {
  cartItems;
  #localStorageKey; //# means private

  constructor(localStorageKey) {
    this.#localStorageKey = localStorageKey;
    this.#loadFromStorage();
  }

  #loadFromStorage() {
    return this.cartItems = JSON.parse(localStorage.getItem(this.#localStorageKey))  || [];
  }

  #saveToStorage() {
    localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItems));
  }

    addToCart(id, quantity) {
      const matchingItem = this.findInCart(id);
      const deliveryOptionId = '1';
      if(matchingItem) matchingItem.quantity += quantity;
      else this.cartItems.push({ id, quantity, deliveryOptionId });

      this.#saveToStorage();
    }

    removeFromCart(productId) {
      this.cartItems = this.cartItems.filter((item) => {
        return item.id !== productId;
      });
      this.#saveToStorage();
    }

    countCartItems() {
      let cartQuantity = 0;
      this.cartItems.forEach((cartItem) => {
        cartQuantity += cartItem.quantity;
      });
      return cartQuantity;
    }

    updateQuantity(productId, newQuantity) {
      const item = this.findInCart(productId);
      if(item) item.quantity = newQuantity;
      this.#saveToStorage();
    }

    updateDeliveryOption(productId, deliveryOptionId) {
      const item = this.findInCart(productId);
      const deliveryOption = getDeliveryOption(deliveryOptionId);
      if(item && deliveryOption) { 
        item.deliveryOptionId = deliveryOptionId;
        this.#saveToStorage();
        }
    }

    findInCart(productId) {
      return this.cartItems.find((item) => item.id === productId);
    }

    clearCart() {
      this.cartItems = [];
      this.#saveToStorage();
    }

    displayCartItemsAmount() {
      const count = this.countCartItems();

      return count === 0 ? '' : count;
    }
}

export const cart = new Cart('cart-oop');
