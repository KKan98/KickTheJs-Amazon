import renderOrderSummary from "../../scripts/checkout/orderSummary.js";
import { getProduct, loadProductsFetch } from "../../data/products.js";
import { centsToDollars } from "../../scripts/utils/money.js";
import { cart } from "../../data/cart-class.js";

describe('test suite: renderOrderSummary', () => {
  const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';
  const testContainerElement = document.querySelector('.js-test-container');

  beforeAll((done) => {
    loadProductsFetch().then(() => {
      done();
    });
  });

  beforeEach(() => {
    spyOn(localStorage, 'setItem');

    testContainerElement.innerHTML = `
      <div class="js-checkout-header"></div>
      <div class="js-order-summary"></div>
      <div class="js-payment-summary"></div>
    `;

    cart.cartItems = [{
      id: productId1,
      quantity: 2,
      deliveryOptionId: '1'
    }, {
      id: productId2,
      quantity: 1,
      deliveryOptionId: '2'    
    }];

    renderOrderSummary();
  });

  afterEach(() => {
    testContainerElement.innerHTML = ``;
  });

  it('displays the cart', () => {
    expect(document.querySelectorAll('.js-cart-item-container').length).toEqual(2);
    expect(document.querySelector(`.js-quantity-label-${productId1}`).innerText).toEqual('2');
    expect(document.querySelector(`.js-quantity-label-${productId2}`).innerText).toEqual('1');
    expect(document.querySelector(`.js-product-name-${productId1}`).innerText)
      .toEqual(getProduct(productId1).name);
    expect(document.querySelector(`.js-product-name-${productId2}`).innerText)
      .toEqual(getProduct(productId2).name);
    expect(document.querySelector(`.js-product-price-${productId1}`).innerText)
      .toEqual(`$${centsToDollars(getProduct(productId1).priceCents)}`);
    expect(document.querySelector(`.js-product-price-${productId2}`).innerText)
      .toEqual(`$${centsToDollars(getProduct(productId2).priceCents)}`);
  });

  it('deletes the product', () => {
    document.querySelector(`.js-delete-link-${productId1}`).click();
    expect(document.querySelectorAll('.js-cart-item-container').length).toEqual(1);
    expect(document.querySelector(`.js-cart-item-container-${productId1}`)).toEqual(null);
    expect(document.querySelector(`.js-cart-item-container-${productId2}`)).not.toEqual(null);
    expect(cart.cartItems.length).toEqual(1);
    expect(cart.cartItems[0].id).toEqual(productId2);
    expect(document.querySelector(`.js-product-name-${productId2}`).innerText)
      .toEqual(getProduct(productId2).name);
    expect(document.querySelector(`.js-product-price-${productId2}`).innerText)
      .toEqual(`$${centsToDollars(getProduct(productId2).priceCents)}`);
  });

  it('updates delivery option', () => {
    document.querySelector(`.js-delivery-option-${productId1}-3`).click();
    expect(document.querySelector(`.js-delivery-option-input-${productId1}-3`)
      .checked).toEqual(true);
    expect(cart.cartItems.length).toEqual(2);
    expect(cart.cartItems[0].id).toEqual(productId1);
    expect(cart.cartItems[0].deliveryOptionId).toEqual('3');
    expect(document.querySelector('.js-shipping-price')
      .innerHTML).toEqual('$14.98');
    expect(document.querySelector('.js-total-price')
      .innerHTML).toEqual('$63.50');
  });
});