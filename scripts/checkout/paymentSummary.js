import { cart } from "../../data/cart-class.js";
import { getDeliveryOption } from "../../data/deliveryOptions.js";
import orders from "../../data/orders.js";
import { getProduct } from "../../data/products.js";
import { centsToDollars } from "../utils/money.js";

export default function renderPaymentSummary() {
  console.log(orders);
  let totalPriceCents = 0;
  let shippingPriceCents = 0;
  cart.cartItems.forEach((cartItem) => {
    const product = getProduct(cartItem.id);
    totalPriceCents += product.priceCents * cartItem.quantity

    const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId);
    shippingPriceCents += deliveryOption.priceCents;
  });

  const totalBeforeTaxCents = totalPriceCents + shippingPriceCents;
  const taxCents = totalBeforeTaxCents * 0.1;
  const totalCents = totalBeforeTaxCents + taxCents;

  const paymentSummaryHTML = `
    <div class="payment-summary-title">
      Order Summary
    </div>

    <div class="payment-summary-row">
      <div>Items (${cart.countCartItems()}):</div>
      <div class="payment-summary-money">$${centsToDollars(totalPriceCents)}</div>
    </div>

    <div class="payment-summary-row">
      <div>Shipping &amp; handling:</div>
      <div class="payment-summary-money js-shipping-price">$${centsToDollars(shippingPriceCents)}</div>
    </div>

    <div class="payment-summary-row subtotal-row">
      <div>Total before tax:</div>
      <div class="payment-summary-money">$${centsToDollars(totalBeforeTaxCents)}</div>
    </div>

    <div class="payment-summary-row">
    </div>
      <div>Estimated tax (10%):</div>
      <div class="payment-summary-money">$${centsToDollars(taxCents)}</div>

    <div class="payment-summary-row total-row">
      <div>Order total:</div>
      <div class="payment-summary-money js-total-price">$${centsToDollars(totalCents)}</div>
    </div>

    <button class="place-order-button button-primary js-place-order" ${cart.cartItems.length === 0 ? 'disabled' : ''}>
      Place your order
    </button>
  `

  document.querySelector('.js-payment-summary')
    .innerHTML = paymentSummaryHTML;
  
  document.querySelector('.js-place-order')
    .addEventListener('click', async () => {
      try {
        const response = await fetch('https://supersimplebackend.dev/orders', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            cart: cart.cartItems.map((item) => {
              return {
                productId: item.id,
                quantity: item.quantity,
                deliveryOptionId: item.deliveryOptionId
              }
            })
          })
        });

      const order = await response.json();
      orders.addOrder(order);
    
      } catch (error) {
        console.log('Unexpected error. Try again later.', error)
      }

      window.location.href = 'orders.html'
    });
}
