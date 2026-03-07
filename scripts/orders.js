import renderOrdersPage from "./orders/ordersPage.js";
import renderOrdersHeader from "./orders/ordersHeader.js";
import { loadProductsFetch } from "../data/products.js";

async function loadPage() { 
  try {
    await loadProductsFetch();
  } catch(error) {
    throw('Unexpected error happend. Please try again later.', error);
  }

  renderOrdersHeader();
  renderOrdersPage();
}

loadPage();