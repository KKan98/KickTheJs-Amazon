import { getDeliveryOption } from "./deliveryOptions.js";

export let cart;

loadFromStorage();

export function addToCart(id, quantity) {
  const matchingItem = findInCart(id);
  const deliveryOptionId = '1';
  if(matchingItem) matchingItem.quantity += quantity;
  else cart.push({ id, quantity, deliveryOptionId });

  saveToStorage();
}

export function removeFromCart(productId) {
  cart = cart.filter((item) => {
    return item.id !== productId;
  });
  saveToStorage();
}

export function countCartItems() {
  let cartQuantity = 0;
  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });
  return cartQuantity;
}

export function updateQuantity(productId, newQuantity) {
  const item = findInCart(productId);
  if(item) item.quantity = newQuantity;
  saveToStorage();
}

export function updateDeliveryOption(productId, deliveryOptionId) {
  const item = findInCart(productId);
  const deliveryOption = getDeliveryOption(deliveryOptionId);
  if(item && deliveryOption) { 
    item.deliveryOptionId = deliveryOptionId;
    saveToStorage();
  }
}

export function findInCart(productId) {
  return cart.find((item) => item.id === productId);
}

export function loadFromStorage(){
  return cart = JSON.parse(localStorage.getItem('cart'))  || [];
}

function saveToStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

/*
export function loadCart(fun) {
  const xhr = new XMLHttpRequest();
  xhr.addEventListener('load', () => {
    cart = (xhr.response);
    console.log(cart);
    fun();
  });
  xhr.open('GET', 'https://supersimplebackend.dev/cart');
  xhr.send();
}*/

export async function loadCartFetch() {
  const promise = await fetch('https://supersimplebackend.dev/cart')
    .then((response) => {
      return response.text();
    }).then((data) => {
      cart = data;
      console.log(cart);
    })
    return promise;
}