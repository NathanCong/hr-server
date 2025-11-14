/**
 * 请求参数检查
 */
export function checkRequestParams(
  requestParams: Record<string, unknown>,
  requiredParams: string[]
) {
  for (const key of requiredParams) {
    if (!requestParams[key]) {
      return { success: false, message: `缺少 ${key} 请求参数` };
    }
  }
  return { success: true, message: '请求参数校验通过' };
}
