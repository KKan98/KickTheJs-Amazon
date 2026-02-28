import { getDeliveryOption } from "./deliveryOptions.js";

function Cart(localStorageKey) {
  const cart = {
    cartItems: undefined,

    loadFromStorage() {
      return this.cartItems = JSON.parse(localStorage.getItem(localStorageKey))  || [];
    },

    saveToStorage() {
      localStorage.setItem(localStorageKey, JSON.stringify(this.cartItems));
    },

    addToCart(id, quantity) {
      const matchingItem = this.findInCart(id);
      const deliveryOptionId = '1';
      if(matchingItem) matchingItem.quantity += quantity;
      else this.cartItems.push({ id, quantity, deliveryOptionId });

      this.saveToStorage();
    },

    removeFromCart(productId) {
      this.cartItems = this.cartItems.filter((item) => {
        return item.id !== productId;
      });
      this.saveToStorage();
    },

    countCartItems() {
      let cartQuantity = 0;
      this.cartItems.forEach((cartItem) => {
        cartQuantity += cartItem.quantity;
    });
    return cartQuantity;
    },

    updateQuantity(productId, newQuantity) {
      const item = this.findInCart(productId);
      if(item) item.quantity = newQuantity;
      this.saveToStorage();
    },

    updateDeliveryOption(productId, deliveryOptionId) {
      const item = this.findInCart(productId);
      const deliveryOption = getDeliveryOption(deliveryOptionId);
      if(item && deliveryOption) { 
        item.deliveryOptionId = deliveryOptionId;
        this.saveToStorage();
        }
    },

    findInCart(productId) {
      return this.cartItems.find((item) => item.id === productId);
    }
  };
  return cart;
}



const cart = Cart('cart-oop');
const businessCart = Cart('cart-business');

cart.loadFromStorage();
businessCart.loadFromStorage();

console.log(cart, businessCart);