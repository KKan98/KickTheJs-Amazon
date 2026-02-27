import { getProduct } from "../../data/products.js";

describe('test suite: getProduct', () => {
  const productId3 = '83d4ca15-0f35-48f5-b7a3-1ea210004f2e';

  it('get existing product', () => {
    const product = getProduct(productId3);
    expect(product.id).toEqual(productId3);
    expect(product.image).toEqual("images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg");
    expect(product.name).toEqual("Adults Plain Cotton T-Shirt - 2 Pack");
    expect(product.rating.stars).toEqual(4.5);
    expect(product.rating.count).toEqual(56);
    expect(product.priceCents).toEqual(799);
    expect(product.type).toEqual("clothing");
  });

  it('get non existing product', () => {
    const product = getProduct(productId3+'asdas');
    expect(product).toEqual(undefined);
  });
});