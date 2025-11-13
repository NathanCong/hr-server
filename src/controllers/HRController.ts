import type { Context } from 'koa';
import HRService from '@/services/HRService';
import { formatSuccessResponse, formatFailureResponse } from '@/utils/response';

export default class HRController {
  static async getEmployees(ctx: Context) {
    try {
      const res = await HRService.getEmployees();
      ctx.body = formatSuccessResponse(res);
    } catch (err) {
      if (err instanceof Error) {
        ctx.body = formatFailureResponse(err.message);
      } else {
        ctx.body = formatFailureResponse('获取员工列表失败');
      }
    }
  }
}
