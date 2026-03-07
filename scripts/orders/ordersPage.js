import orders from "../../data/orders.js";
import dayjs from "https://unpkg.com/dayjs@1.11.10/esm/index.js";
import { getProduct } from "../../data/products.js";
import { cart } from "../../data/cart-class.js";
import renderOrdersHeader from "./ordersHeader.js";

export default async function renderOrdersPage() {
  let orderPageHTML = '';
  orders.orderItems.forEach((order) => {
    const orderPlacedDate = dayjs(order.orderTime).format('MMMM D');
    orderPageHTML += `
      <div class="order-container">
        <div class="order-header">
          <div class="order-header-left-section">
            <div class="order-date">
              <div class="order-header-label">Order Placed:</div>
              <div>${orderPlacedDate}</div>
            </div>
            <div class="order-total">
              <div class="order-header-label">Total:</div>
              <div>$${orders.calculateTotalCost(order)}</div>
            </div>
          </div>

          <div class="order-header-right-section">
            <div class="order-header-label">Order ID:</div>
            <div>${order.id}</div>
          </div>
        </div>

        <div class="order-details-grid">
          ${renderProducts(order)}
        </div>
      </div>
    `
  });

  document.querySelector('.js-order-summary')
    .innerHTML = orderPageHTML;

  buyAgain();
}

function renderProducts(order) {  
  let productsHTML = '';
  order.products.forEach((productItem) => {
    const estimatedDeliveryTime = productItem.estimatedDeliveryTime;
    const product = getProduct(productItem.productId);
    productsHTML += `
      <div class="product-image-container">
        <img src="${product.image}">
      </div>

      <div class="product-details">
        <div class="product-name">
          ${product.name}
        </div>
        <div class="product-delivery-date">
          Arriving on: ${dayjs(estimatedDeliveryTime).format('MMMM D')}
        </div>
        <div class="product-quantity">
          Quantity: ${productItem.quantity}
        </div>
        <button class="buy-again-button button-primary">
          <img class="buy-again-icon" src="images/icons/buy-again.png">
          <span class="buy-again-message js-buy-again-button"
          data-product-id="${product.id}"
          data-order-id="${order.id}">
          Buy it again</span>
        </button>
      </div>

      <div class="product-actions">
        <a href="tracking.html">
          <button class="track-package-button button-secondary">
            Track package
          </button>
        </a>
      </div>
    `
  })
  return productsHTML;
}

function buyAgain() {
  document.querySelectorAll('.js-buy-again-button')
    .forEach((button) => {
      button.addEventListener('click', () => {
        const { productId } = button.dataset;
        const { orderId } = button.dataset;
        cart.addToCart(productId, 1);
        renderOrdersHeader();
      });
    });
}
