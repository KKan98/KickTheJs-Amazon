export let cart = [{
  productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
  quantity: 2
}, {
  productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
  quantity: 1
}];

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

export function removeFromCart(productId) {
  cart = cart.filter((item) => {
    return item.productId !== productId;
  });
}