import { centsToDollars } from "../../scripts/utils/money.js";

console.log('test suite: formatCurrency')
console.log('converts cents into dollars');
if(centsToDollars(2095) === '20.95') {
  console.log('Passed');
} else {
  console.log('failed');
}

console.log('converts 0 into dollars');
if(centsToDollars(0) === '0.00') {
  console.log('Passed')
} else {
  console.log('Failed');
}

console.log('rounds up to the nearest cent');
if(centsToDollars(2000.5) === '20.01') {
  console.log('Passed')
} else {
  console.log('Failed');
}

console.log('rounds down to the nearest cent');
if(centsToDollars(2000.4) === '20.00') {
  console.log('Passed')
} else {
  console.log('Failed');
}

console.log('rounds up to the nearest cent');
if(centsToDollars(-1000) === '-10') {
  console.log('Passed')
} else {
  console.log('Failed');
}