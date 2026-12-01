const { calcTotal, maxTickets } = require('../js/pricing');

test('club members may buy up to 6', function () { assertEq(maxTickets(true), 6); });
test('club member can order 6 tickets', function () { assertEq(calcTotal(6, true), 1752); });
test('club member cannot order 7 tickets', function () { assertEq(calcTotal(7, true), null); });
test('regular customers still limited to 8', function () { assertEq(calcTotal(9, false), null); });
