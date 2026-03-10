import { loadProductsFetch } from "../data/products.js";
import renderProductsGrid from "./amazon/amazonPage.js";
import renderAmazonHeader from "./amazonHeader.js";
import setupSearch from "./search.js";

async function loadPage() {
  await loadProductsFetch();

  renderAmazonHeader();
  setupSearch();
  renderProductsGrid();
}

loadPage();
