import { cart } from "../../data/cart-class.js";

describe('test suite: addToCart', () => {
  
  const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';
  const productId3 = '83d4ca15-0f35-48f5-b7a3-1ea210004f2e';
  beforeEach(() => {
    spyOn(localStorage, 'setItem');

    cart.cartItems = [{
      id: productId1,
      quantity: 2,
      deliveryOptionId: '1'
    }, {
      id: productId2,
      quantity: 1,
      deliveryOptionId: '2'    
    }];
  });

  it('adds existing item to the cart', () => {
    cart.addToCart(productId3, 3);
    expect(cart.cartItems.length).toEqual(3);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart.cartItems[0].id).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart.cartItems[0].quantity).toEqual(2);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart-oop',JSON.stringify(cart.cartItems));
  });

  it('adds a new item to the cart', () => {
    cart.addToCart(productId1, 1);
    expect(cart.cartItems.length).toEqual(2);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart.cartItems[0].id).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart.cartItems[0].quantity).toEqual(3);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart-oop',JSON.stringify(cart.cartItems));
  });

  it('removes existing product from cart', () => {
    cart.removeFromCart(productId1);
    expect(cart.cartItems.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart.cartItems[0].id).toEqual(productId2);
    expect(cart.cartItems[0].quantity).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart-oop',JSON.stringify(cart.cartItems));
  });

  it('removes not existing product from cart', () => {
    cart.removeFromCart(productId3);
    expect(cart.cartItems.length).toEqual(2);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart.cartItems[0].id).toEqual(productId1);
    expect(cart.cartItems[0].quantity).toEqual(2);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart-oop',JSON.stringify(cart.cartItems));
  });

  it('updates delivery option for a product inside a cart', () => {
    cart.updateDeliveryOption(productId2, '3');
    expect(cart.cartItems[1].id).toEqual(productId2);
    expect(cart.cartItems[1].deliveryOptionId).toEqual('3');
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
  });

  it('updates delivery option for a product not inside a cart', () => {
    cart.updateDeliveryOption(productId3, '3');
    expect(cart.cartItems.length).toEqual(2);
    expect(localStorage.setItem).toHaveBeenCalledTimes(0);
  });

  it('updates delivery option for a product inside a cart with invalid option', () => {
    cart.updateDeliveryOption(productId1, '4');
    expect(cart.cartItems.length).toEqual(2);
    expect(localStorage.setItem).toHaveBeenCalledTimes(0);
  });
});