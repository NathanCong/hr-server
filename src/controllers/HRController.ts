import type { Context } from 'koa';
import { checkRequestParams } from '@/utils/request';
import HRService from '@/services/HRService';
import { formatSuccessResponse, formatFailureResponse } from '@/utils/response';
import dayjs from 'dayjs';

export default class HRController {
  static async getEmployees(ctx: Context) {
    try {
      const res = await HRService.getEmployees();
      const total = res?.length || 0;
      const list =
        res?.map(item => {
          const { emp_id, emp_name, emp_email, created_at } = item;
          return {
            empId: emp_id,
            empName: emp_name,
            empEmail: emp_email,
            createTime: dayjs(created_at).format('YYYY-MM-DD HH:mm:ss'),
          };
        }) || [];
      ctx.body = formatSuccessResponse({ list, total });
    } catch (err) {
      if (err instanceof Error) {
        ctx.body = formatFailureResponse(err.message);
      } else {
        ctx.body = formatFailureResponse('获取员工列表失败');
      }
    }
  }

  static async addEmployee(ctx: Context) {
    try {
      const params = ctx.request.body as AddEmployeeRequestParams;
      const { success, message } = checkRequestParams(params, ['empName', 'empEmail']);
      if (!success) {
        ctx.body = formatFailureResponse(message);
        return;
      }
      await HRService.addEmployee(params);
      ctx.body = formatSuccessResponse(null);
    } catch (err) {
      if (err instanceof Error) {
        ctx.body = formatFailureResponse(err.message);
      } else {
        ctx.body = formatFailureResponse('添加新员工失败');
      }
    }
  }
}
