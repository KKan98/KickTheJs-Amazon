import dayjs from "https://unpkg.com/dayjs@1.11.10/esm/index.js";

export const deliveryOptions = [{
  id: '1',
  deliveryDays: 7,
  priceCents: 0
}, {
  id: '2',
  deliveryDays: 3,
  priceCents: 499
}, {
  id: '3',
  deliveryDays: 1,
  priceCents: 999
}];

export function calculateDeliveryDate(deliveryOption) {
    const today = dayjs();
    const deliveryDate = isWeekend(today, deliveryOption);
    return deliveryDate.format('dddd, MMMM D');
}

export function getDeliveryOption(deliveryOptionId) {
  const deliveryOption = deliveryOptions.find((element) => deliveryOptionId === element.id);
  return deliveryOption || deliveryOptions[0];
}



function isWeekend(today, deliveryOption) {
  let deliveryDate = today;
    for(let i = 0; i < deliveryOption.deliveryDays; i++) {
      deliveryDate = deliveryDate.add(1, 'days');
      if(deliveryDate.format('dddd') === 'Saturday') i--;
      else if(deliveryDate.format('dddd') === 'Sunday') i--;
    }
    return deliveryDate;
}