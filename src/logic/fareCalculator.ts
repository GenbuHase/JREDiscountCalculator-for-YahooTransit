/**
 * 株主優待割引（4割引）適用後の運賃を計算します。
 * JRの運賃計算規則に基づき、10円未満は切り捨てます。
 * @param price 正規運賃
 * @returns 割引後の運賃
 */
export const calculateDiscountFare = (price: number): number => {
  // 4割引 = 60%の価格
  // 10円未満切り捨て: Math.floor(price * 0.6 / 10) * 10
  return Math.floor((price * 0.6) / 10) * 10;
};
