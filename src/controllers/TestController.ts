import type { Context } from 'koa';
import TestService from '@/services/TestService';
import Response from '@/utils/Response';

export default class TestController {
  static async index(ctx: Context) {
    // 获取数据
    const data = await TestService.index();
    // 处理响应
    ctx.body = Response.formatSuccessResponse(data);
  }
}
