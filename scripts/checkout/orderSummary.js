import { cart, countCartItems, removeFromCart, updateQuantity, updateDeliveryOption } from "../../data/cart.js";
import { getProduct } from "../../data/products.js";
import { centsToDollars } from "../utils/money.js";
import dayjs from "https://unpkg.com/dayjs@1.11.10/esm/index.js";
import { deliveryOptions, getDeliveryOption } from "../../data/deliveryOptions.js";
import renderPaymentSummary from "./paymentSummary.js";

export default function renderOrderSummary() {
  let orderSummaryHTML = '';
  cart.forEach((cartItem) => {
    const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId);
    const today = dayjs();
    const deliveryDate = today.add(deliveryOption.deliveryDays, 'days');
    const dateString = deliveryDate.format('dddd, MMMM D');
    
    const product = getProduct(cartItem.id);
    orderSummaryHTML += 
    `
      <div class="cart-item-container js-cart-item-container-${product.id}">
        <div class="delivery-date js-delivery-date-${product.id}">
          Delivery date: ${dateString}
        </div>

        <div class="cart-item-details-grid">
          <img class="product-image"
            src="${product.image}">

          <div class="cart-item-details">
            <div class="product-name">
              ${product.name}
            </div>
            <div class="product-price">
              $${centsToDollars(product.priceCents)}
            </div>
              <div class="product-quantity">
                <span>
                  Quantity: <span class="quantity-label js-quantity-label-${product.id}">${cartItem.quantity}</span>
                </span>
                <span class="update-quantity-link link-primary js-update-link"
                data-product-id="${product.id}">
                  Update
                </span>
                <input type="number" min="0" max="100" class="quantity-input js-quantity-input-${product.id}" value="${cartItem.quantity}">
                <span class="save-quantity-link link-primary js-save-link"
                data-product-id="${product.id}">
                  Save
                </span>
                <span class="delete-quantity-link link-primary js-delete-link" 
                data-product-id="${product.id}">
                  Delete
                </span>
              </div>
            </div>

            <div class="delivery-options">
              <div class="delivery-options-title">
                Choose a delivery option:
              </div>
              ${deliveryOptionsHTML(product.id, cartItem)}
            </div>
          </div>
        </div>
      `;
  });
  
  document.querySelector('.js-order-summary')
    .innerHTML = orderSummaryHTML;

  deleteCartItem();
  updateCartItem();
  saveCartItem();
  updateCartItemDeliveryOption();

  document.querySelector('.js-checkout')
  .innerHTML = countCartItems();
}


function removeCartItemFromDOM(productId) {
  removeFromCart(productId);
  document.querySelector(`.js-cart-item-container-${productId}`).remove();
  document.querySelector('.js-checkout').innerHTML = countCartItems();
}

function deleteCartItem() {
  document.querySelectorAll('.js-delete-link')
    .forEach((link) => {
      link.addEventListener('click', () => {
        const { productId } = link.dataset;
        removeCartItemFromDOM(productId);
        renderPaymentSummary();
      });
    });
}

function updateCartItem() {
  document.querySelectorAll('.js-update-link')
    .forEach((link) => {
      link.addEventListener('click', () => {
        const { productId } = link.dataset;
        document.querySelector(`.js-cart-item-container-${productId}`)
          .classList.add('is-editing-quantity');
      });
    });
}

function saveCartItem() {
  document.querySelectorAll('.js-save-link')
    .forEach((link) => {
      link.addEventListener('click', () => {
        const { productId } = link.dataset;
        document.querySelector(`.js-cart-item-container-${productId}`)
          .classList.remove('is-editing-quantity');

        const newQuantity = Number(document.querySelector(`.js-quantity-input-${productId}`).value);

        if(newQuantity < 0 || newQuantity > 100) {
          return alert('Quantity number should be between 0 and 100. Please choose applicable number.');
        }

        updateQuantity(productId, newQuantity);
        if(newQuantity === 0) removeCartItemFromDOM(productId)
        else {
          document.querySelector(`.js-quantity-label-${productId}`)
            .innerHTML = newQuantity;
          document.querySelector('.js-checkout')
            .innerHTML = countCartItems();
        }

        renderPaymentSummary();
      });
    });
}

function updateCartItemDeliveryOption() {
  document.querySelectorAll('.js-delivery-option')
    .forEach((deliveryOption) => {
      const { productId, deliveryOptionId } = deliveryOption.dataset;
            deliveryOption.addEventListener('click', () => {
          updateDeliveryOption(productId, deliveryOptionId);
          renderOrderSummary();
          renderPaymentSummary();
        });
    });
}

function deliveryOptionsHTML(productId, cartItem) {
  const today = dayjs();
  let html = '';
  deliveryOptions.forEach((deliveryOption) => {
    const deliveryDate = today.add(deliveryOption.deliveryDays, 'days');
    const dateString = deliveryDate.format('dddd, MMMM D');
    const priceCents = deliveryOption.priceCents === 0 
      ? 'FREE'
      : `$${centsToDollars(deliveryOption.priceCents)} -` ;
    const isChecked = deliveryOption.id === cartItem.deliveryOptionId;
    html += `
      <div class="delivery-option js-delivery-option"
      data-product-id"=${productId}"
      data-delivery-option-id="${deliveryOption.id}">
        <input type="radio" 
          ${isChecked ? 'checked' : ''}
          class="delivery-option-input"
          name="delivery-option-${productId}">
        <div>
          <div class="delivery-option-date">
            ${dateString}
          </div>
          <div class="delivery-option-price">
            ${priceCents} Shipping
          </div>
        </div>
      </div>
    `
  });
  return html;
}