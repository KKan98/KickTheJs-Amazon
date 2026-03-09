import orders from "../data/orders.js";
import { getProduct, loadProductsFetch } from "../data/products.js";
import { formatWeekdayMonthDay } from "./utils/day.js";

await loadProductsFetch();
const url = new URL(window.location.href);
const orderId = url.searchParams.get('orderId');
const productId = url.searchParams.get('productId');
const product = orders.filterProducts(orderId, productId);
const productDetails = getProduct(productId);

renderTrackingPage();
function renderTrackingPage() {
  console.log(product, productDetails);
  const html = `
    <div class="order-tracking">
      <a class="back-to-orders-link link-primary" href="orders.html">
        View all orders
      </a>

      <div class="delivery-date">
        Arriving on ${formatWeekdayMonthDay(product.estimatedDeliveryTime)}
      </div>

      <div class="product-info">
        ${productDetails.name}
      </div>

      <div class="product-info">
        Quantity: ${product.quantity}
      </div>

      <img class="product-image" src="${productDetails.image}">

      <div class="progress-labels-container">
        <div class="progress-label">
          Preparing
        </div>
        <div class="progress-label current-status">
          Shipped
        </div>
        <div class="progress-label">
          Delivered
        </div>
      </div>

      <div class="progress-bar-container">
        <div class="progress-bar"></div>
      </div>
    </div>
  `
  document.querySelector('.js-order-tracking')
    .innerHTML = html;
}