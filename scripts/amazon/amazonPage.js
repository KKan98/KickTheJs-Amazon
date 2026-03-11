import { cart } from '../../data/cart-class.js';
import { products } from '../../data/products.js';
import renderAmazonHeader from '../amazonHeader.js';

export default function renderProductsGrid() {
  const url = new URL(window.location.href);
  const searchParam = url.searchParams.get('search') || '';
  history.replaceState(null, '', 'amazon.html');
  let productsHTML = '';
  products.forEach((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchParam.toLowerCase()) || product.keywords.some(keyword => keyword.toLowerCase().includes(searchParam.toLowerCase()));
    if(matchesSearch) {
      productsHTML += `
        <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
            src="${product.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="${product.getStarsUrl()}">
            <div class="product-rating-count link-primary">
              ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            ${product.getPrice()}
          </div>

          <div class="product-quantity-container">
            <select class="js-quantity-selector-${product.id}">
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>
          
          ${product.extraInfoHTML()}

          <div class="product-spacer"></div>

          <div class="added-to-cart js-added-to-cart-${product.id}">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart-button"
          data-product-id="${product.id}">
            Add to Cart
          </button>
        </div>
      `;
    }
  });

  const productsGridElement = document.querySelector('.js-products-grid');
  productsGridElement.innerHTML = productsHTML;

  let addedMessageTimeoutId = {};

  function displayAddedCheckmark(productId) {
    const addedToCartElement = document.querySelector(`.js-added-to-cart-${productId}`);
    addedToCartElement.classList.add('added-to-cart-visible');

    const previousTimeoutId = addedMessageTimeoutId[productId];
    if(previousTimeoutId) clearTimeout(previousTimeoutId);

    const timeoutId = setTimeout(() => {
      addedToCartElement.classList.remove('added-to-cart-visible');
    }, 2000); 

    addedMessageTimeoutId[productId] = timeoutId;
  }

  document.querySelectorAll('.js-add-to-cart-button')
    .forEach((button) => {
      button.addEventListener('click', () => {
        const { productId } = button.dataset;
        const quantitySelectorElement = document.querySelector(`.js-quantity-selector-${productId}`);
        const quantity = Number(quantitySelectorElement.value);

        cart.addToCart(productId, quantity);
        renderAmazonHeader();
        displayAddedCheckmark(productId);
      });
  });
}
