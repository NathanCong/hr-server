import type { Context } from 'koa';
import type {
  GetEmployeesParams,
  AddEmployeeParams,
  DelEmployeeParams,
} from '@/services/HRService';
import Request from '@/utils/Request';
import HRService from '@/services/HRService';
import Response from '@/utils/Response';

export default class HRController {
  /**
   * 获取员工列表
   */
  static async getEmployees(ctx: Context) {
    // 参数检测
    const requestParams = ctx.request.query as GetEmployeesParams;
    const requiredParams = ['pageNum', 'pageSize'];
    const { success, message } = Request.checkRequestParams(requestParams, requiredParams);
    if (!success) {
      ctx.body = Response.formatFailureResponse(message);
      return;
    }
    // 执行查询
    try {
      const data = await HRService.getEmployees(requestParams);
      ctx.body = Response.formatSuccessResponse(data);
    } catch (err) {
      ctx.body = Response.formatFailureResponse(err instanceof Error ? err.message : '未知错误');
    }
  }

  /**
   * 添加员工
   */
  static async addEmployee(ctx: Context) {
    // 参数检测
    const requestParams = ctx.request.body as AddEmployeeParams;
    const requiredParams = ['empId', 'empName', 'empEmail', 'empStatus', 'creator'];
    const { success, message } = Request.checkRequestParams(requestParams, requiredParams);
    if (!success) {
      ctx.body = Response.formatFailureResponse(message);
      return;
    }
    // 执行添加
    try {
      await HRService.addEmployee(requestParams);
      ctx.body = Response.formatSuccessResponse(null);
    } catch (err) {
      ctx.body = Response.formatFailureResponse(err instanceof Error ? err.message : '未知错误');
    }
  }

  static async delEmployee(ctx: Context) {
    // 参数检测
    const requestParams = ctx.request.body as DelEmployeeParams;
    const requiredParams = ['empId'];
    const { success, message } = Request.checkRequestParams(requestParams, requiredParams);
    if (!success) {
      ctx.body = Response.formatFailureResponse(message);
      return;
    }
    // 执行删除
    try {
      await HRService.delEmployee(requestParams);
      ctx.body = Response.formatSuccessResponse(null);
    } catch (err) {
      ctx.body = Response.formatFailureResponse(err instanceof Error ? err.message : '未知错误');
    }
  }
}
