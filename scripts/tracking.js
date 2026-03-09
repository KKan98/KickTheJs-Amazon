import { loadCartFetch } from '../data/cart.js';
import { loadProductsFetch } from '../data/products.js';
import renderAmazonHeader from './amazonHeader.js';
import renderTrackingPage from './tracking/trackingPage.js';

async function loadPage() {
  await loadProductsFetch();
  await loadCartFetch();

  renderAmazonHeader();
  renderTrackingPage();
}

loadPage();
