/**
 * 指定された路線名がJR（または新幹線）であるかを判定します。
 * @param lineName 路線名
 * @returns JRまたは新幹線であれば true
 */
export const isJRLine = (lineName: string): boolean => {
  return lineName.includes('JR') || lineName.includes('新幹線');
};
