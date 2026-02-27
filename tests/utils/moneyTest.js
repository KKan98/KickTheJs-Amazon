import { centsToDollars } from "../../scripts/utils/money.js";

describe('test suite: formatCurrency', () => {
  it('converts cents into dollars', () => {
    expect(centsToDollars(2095)).toEqual('20.95');
  });
  it('converts 0 into dollars', () => {
    expect(centsToDollars(0)).toEqual('0.00');
  });
  it('rounds up to the nearest cent', () => {
    expect(centsToDollars(2000.5)).toEqual('20.01');
  });
});