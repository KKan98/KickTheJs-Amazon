import { loadProductsFetch } from "../data/products.js";
import renderProductsGrid from "./amazon/amazonPage.js";
import renderAmazonHeader from "./amazonHeader.js";

async function loadPage() {
  await loadProductsFetch();

  renderAmazonHeader();
  renderProductsGrid();
}

loadPage();
