const TICKET_PRICE = 350;
const SERVICE_FEE = 12;
const MAX_TICKETS = 8;
const MEMBER_MAX_TICKETS = 4;
const MEMBER_DISCOUNT_PERCENT = 20;
const STUDENT_DISCOUNT_PERCENT = 15;

function maxTickets(isMember = false) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

function calcTotal(qty, isMember = false, isStudent = false) {
  if (qty < 1 || qty > maxTickets(isMember)) {
    return null;
  }
  const discountPercent = Math.max(
    isMember ? MEMBER_DISCOUNT_PERCENT : 0,
    isStudent ? STUDENT_DISCOUNT_PERCENT : 0
  );
  const ticketPrice = TICKET_PRICE * (100 - discountPercent) / 100;
  return qty * (ticketPrice + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, MEMBER_MAX_TICKETS, MEMBER_DISCOUNT_PERCENT, STUDENT_DISCOUNT_PERCENT, maxTickets, calcTotal };
}
