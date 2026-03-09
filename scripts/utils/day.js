import dayjs from "https://unpkg.com/dayjs@1.11.10/esm/index.js";

export function formatMonthDay(date) {
  return dayjs(date).format('MMMM D');
}

export function formatWeekdayMonthDay(date) {
  return dayjs(date).format('dddd, MMMM D');
}

export function skipWeekend(deliveryOption) {
  let deliveryDate = dayjs();
    for(let i = 0; i < deliveryOption.deliveryDays; i++) {
      deliveryDate = deliveryDate.add(1, 'days');
      if(deliveryDate.format('dddd') === 'Saturday') i--;
      else if(deliveryDate.format('dddd') === 'Sunday') i--;
    }
  return deliveryDate;
}
