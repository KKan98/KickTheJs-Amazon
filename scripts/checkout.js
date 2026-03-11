import renderOrderSummary from "./checkout/orderSummary.js";
import renderPaymentSummary from "./checkout/paymentSummary.js";
import renderCheckoutHeader from "./checkout/checkoutHeader.js";
import { loadProductsFetch } from "../data/products.js";
import { loadCartFetch } from "../data/cart.js";
//import "../data/backend-practice.js"
//import "../data/car.js";
//import '../data/cart-class.js'; //runs all the code inside a file

async function loadPage() {
  try {
    await Promise.all([
    loadProductsFetch(),
    loadCartFetch()
    ]);
  } catch(e) {
    console.log('Unexpected error. Please try again later.', e);
    return;
  }
  
  renderOrderSummary();
  renderPaymentSummary();
  renderCheckoutHeader();
};
loadPage();

/*
Promise.all([
  loadProductsFetch(),
  new Promise((resolve) => {
    loadCart(() => {
      resolve('value2');
    });
  })  
]).then((values) => {
  console.log(values);
  renderOrderSummary();
  renderPaymentSummary();
  renderCheckoutHeader();
});
*/
/*
new Promise((resolve) => {  // inner function is run immedietly
  loadProducts(() => {
    resolve('value1');
  });

}).then((value) => {
  return new Promise((resolve) => {
    loadCart(() => {
      resolve('value2');
      console.log(value);
    });
  });

}).then((value) => {
  console.log(value);
  renderOrderSummary();
  renderPaymentSummary();
  renderCheckoutHeader();
});
*/
