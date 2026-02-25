export const cart = [];

export function addToCart(id, quantity) {
  let matchingItem;
  cart.forEach((cartItem) => {
    if(cartItem.id === id) {
      matchingItem = cartItem;
    }
  });

  if(matchingItem) {
    matchingItem.quantity += quantity;
  } else {
    cart.push({ id, quantity });
  }
}