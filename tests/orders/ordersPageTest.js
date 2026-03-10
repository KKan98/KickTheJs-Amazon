import orders from "../../data/orders.js";
import { getProduct, loadProductsFetch } from "../../data/products.js";
import renderOrdersPage from "../../scripts/orders/ordersPage.js";
import { formatMonthDay } from "../../scripts/utils/day.js";

describe('test suite: renderOrdersPage', () => {
  const testContainerElement = document.querySelector('.js-test-container');

  const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';
  const productId3 = 'b0f17cc5-8b40-4ca5-9142-b61fe3d98c85';

  const orderId1 = 'a66fe3e7-2bc8-4d8a-a9ee-9fe06c55307c';
  const orderId2 = '75f7bac4-e834-407f-bc21-5cbe091fb9ea';

  beforeAll(async () => {
    await loadProductsFetch();
  });

  beforeEach(() => {
    spyOn(localStorage, 'setItem');
    testContainerElement.innerHTML = `
      <div class="js-order-summary"></div>
    `

    orders.orderItems = [
      {
        id: orderId1,
        orderTime: "2026-03-07T21:33:34.482Z",
        totalCostCents: 2610,
        products: [
            {
                productId: productId1,
                quantity: 1,
                estimatedDeliveryTime: "2026-03-08T21:33:34.482Z",
                variation: null
            }
        ]
      },
      {
        id: orderId2,
        orderTime: "2026-03-07T21:33:27.223Z",
        totalCostCents: 10581,
        products: [
            {
                productId: productId1,
                quantity: 1,
                estimatedDeliveryTime: "2026-03-14T21:33:27.223Z",
                variation: null
            },
            {
                productId: productId2,
                quantity: 1,
                estimatedDeliveryTime: "2026-03-08T21:33:27.223Z",
                variation: null
            },
            {
                productId: productId3,
                quantity: 3,
                estimatedDeliveryTime: "2026-03-10T21:33:27.223Z",
                variation: null
            }
        ]
      }
    ]
    renderOrdersPage();
  });

  afterAll(() => {
    testContainerElement.innerHTML = '';
  });

  it('displays orders', () => {
    expect(orders.orderItems.length).toEqual(2);
    expect(document.querySelectorAll('.js-order-container').length).toEqual(2);
    expect(document.querySelectorAll('.js-product-details').length).toEqual(4);
    expect(document.querySelector(`.js-product-image-${productId1}-${orderId1}`)
      .getAttribute('src')).toEqual(getProduct(productId1).image);
    expect(document.querySelector(`.js-product-name-${productId1}-${orderId1}`)
      .innerText).toEqual(getProduct(productId1).name);
    expect(document.querySelector(`.js-product-delivery-time-${productId3}-${orderId2}`)
      .innerText).toContain(formatMonthDay("2026-03-10T21:33:27.223Z"));
    expect(document.querySelector(`.js-product-quantity-${productId3}-${orderId2}`)
      .innerText).toContain('3');
  });

  it('goes to tracking page', () => {  
    expect(document.querySelector(`.js-go-to-tracking-page-${orderId2}-${productId2}`)
      .getAttribute('href')).toContain(orderId2);
    expect(document.querySelector(`.js-go-to-tracking-page-${orderId2}-${productId2}`)
      .getAttribute('href')).toContain(productId2);
  });
});

