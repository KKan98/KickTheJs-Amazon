import { formatWeekdayMonthDay, skipWeekend } from "../scripts/utils/day.js";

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
    const deliveryDate = skipWeekend(deliveryOption);
    return formatWeekdayMonthDay(deliveryDate);
}

export function getDeliveryOption(deliveryOptionId) {
  const deliveryOption = deliveryOptions.find((element) => deliveryOptionId === element.id);
  return deliveryOption;
}
