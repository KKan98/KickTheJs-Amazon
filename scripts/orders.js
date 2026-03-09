import renderOrdersPage from "./orders/ordersPage.js";
import renderAmazonHeader from "./amazonHeader.js";
import { loadProductsFetch } from "../data/products.js";

async function loadPage() { 
  try {
    await loadProductsFetch();
  } catch(error) {
    throw('Unexpected error happend. Please try again later.', error);
  }

  renderAmazonHeader();
  renderOrdersPage();
}

loadPage();
