export let cart =  JSON.parse(localStorage.getItem('cart')) || [];

export function addToCart(id, quantity) {
  const matchingItem = cart.find((cartItem) =>cartItem.id === id
  );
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
  const item = cart.find((item) => item.id === productId);
  if(item) item.quantity = newQuantity;
  saveToStorage();
}

function saveToStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}