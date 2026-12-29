// 借助十进制指数记法四舍五入，避免 1.005 * 100 = 100.49999... 这类二进制浮点误差
function roundToCents(value) {
  return Number(`${Math.round(Number(`${value}e2`))}e-2`);
}

export function lowStockItems(items, threshold) {
  return items
    .filter((item) => item.stock < threshold)
    .map((item) => item.name)
    .sort();
}

export function totalValue(items) {
  const total = items.reduce((sum, item) => sum + item.price * item.stock, 0);
  return roundToCents(total);
}
