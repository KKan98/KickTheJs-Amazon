import orders from "../data/orders.js";
import { getProduct, loadProductsFetch } from "../data/products.js";
import { formatWeekdayMonthDay } from "./utils/day.js";
import dayjs from "https://unpkg.com/dayjs@1.11.10/esm/index.js";

await loadProductsFetch();

const url = new URL(window.location.href);
const orderId = url.searchParams.get('orderId');
const productId = url.searchParams.get('productId');

const order = orders.findOrder(orderId);
const product = orders.findProduct(orderId, productId);
const productDetails = getProduct(productId);
const percent = calculateProgressBar(order, product);

renderTrackingPage();
setCurrentStatus(percent);


function calculateProgressBar(order, product) {
  const timestamp = (dayjs().valueOf() - dayjs(order.orderTime).valueOf()) / (dayjs(product.estimatedDeliveryTime).valueOf() - dayjs(order.orderTime).valueOf()) * 100;

  const percent = Math.min(100, Math.max(0, timestamp));
  return percent;
}

function renderTrackingPage() {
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
        <div class="progress-label js-preparing">
          Preparing
        </div>
        <div class="progress-label js-shipped">
          Shipped
        </div>
        <div class="progress-label js-delivered">
          Delivered
        </div>
      </div>

      <div class="progress-bar-container">
        <div class="progress-bar" style="width: ${percent}%"></div>
      </div>
    </div>
  `
  document.querySelector('.js-order-tracking')
    .innerHTML = html;
}

function setCurrentStatus(percent) {
  if(percent < 49) {
    document.querySelector('.js-preparing')
      .classList.add('current-status');
  } else if(percent < 99) {
    document.querySelector('.js-shipped')
      .classList.add('current-status');
  } else {
    document.querySelector('.js-delivered')
      .classList.add('current-status');
  }
}
