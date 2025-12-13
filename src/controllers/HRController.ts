import type { Context } from 'koa';
import type { SearchEmployeesParams, InsertEmployeeParams } from '@/services/HRService';
import Request from '@/utils/Request';
import HRService from '@/services/HRService';
import Response from '@/utils/Response';

export default class HRController {
  /**
   * 查询员工
   */
  static async search(ctx: Context) {
    // 参数检测
    const requestParams = ctx.request.query as SearchEmployeesParams;
    const requiredParams = ['pageNum', 'pageSize'];
    const { success, message } = Request.checkRequestParams(requestParams, requiredParams);
    if (!success) {
      ctx.body = Response.formatFailureResponse(message);
      return;
    }
    // 执行查询
    try {
      const result = await HRService.searchEmployees(requestParams);
      ctx.body = Response.formatSuccessResponse(result);
    } catch (error) {
      ctx.body = Response.formatFailureResponse(
        error instanceof Error ? error.message : '未知错误'
      );
    }
  }

  /**
   * 添加员工
   */
  static async insert(ctx: Context) {
    // 参数检测
    const requestParams = ctx.request.body as InsertEmployeeParams;
    const requiredParams = ['empId', 'empName', 'empEmail', 'empStatus', 'creator'];
    const { success, message } = Request.checkRequestParams(requestParams, requiredParams);
    if (!success) {
      ctx.body = Response.formatFailureResponse(message);
      return;
    }
    // 执行添加
    try {
      const result = await HRService.insertEmployee(requestParams);
      if (result) {
        ctx.body = Response.formatSuccessResponse(null);
      } else {
        ctx.body = Response.formatFailureResponse('添加员工失败');
      }
    } catch (error) {
      ctx.body = Response.formatFailureResponse(
        error instanceof Error ? error.message : '未知错误'
      );
    }
  }

  /**
   * 删除员工
   */
  static async delete(ctx: Context) {
    // 参数检测
    const requestParams = ctx.request.body as { empId: string };
    const requiredParams = ['empId'];
    const { success, message } = Request.checkRequestParams(requestParams, requiredParams);
    if (!success) {
      ctx.body = Response.formatFailureResponse(message);
      return;
    }
    // 执行删除
    const { empId } = requestParams;
    try {
      const result = await HRService.deleteEmployee(empId);
      if (result) {
        ctx.body = Response.formatSuccessResponse(null);
      } else {
        ctx.body = Response.formatFailureResponse('删除员工失败');
      }
    } catch (error) {
      ctx.body = Response.formatFailureResponse(
        error instanceof Error ? error.message : '未知错误'
      );
    }
  }
}
