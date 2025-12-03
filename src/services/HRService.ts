import Database from '@/utils/Database';
import dayjs from 'dayjs';

export interface GetEmployeesParams {
  empId?: string;
  empName?: string;
  empEmail?: string;
  empStatus?: number;
  pageNum: number;
  pageSize: number;
  [key: string]: unknown;
}

interface GetEmployeesResult {
  list: Array<unknown>;
  pageNum: number;
  pageSize: number;
  total: number;
}

export interface AddEmployeeParams {
  empId: string;
  empName: string;
  empEmail: string;
  empStatus: number;
  creator: string;
  [key: string]: unknown;
}

export interface DelEmployeeParams {
  empId: string;
  [key: string]: unknown;
}

export default class HRService {
  /**
   * 获取员工列表
   */
  static async getEmployees(params: GetEmployeesParams): Promise<GetEmployeesResult> {
    // 生成基础 SQL 语句
    let getListSql = 'SELECT * FROM employee_base';
    let getTotalSql = 'SELECT COUNT(*) as total FROM employee_base';
    const conditions: string[] = [];
    const getListValues: Array<unknown> = [];
    const getTotalValues: Array<unknown> = [];
    // 生成 WHERE 查询条件
    const isDeleted = false;
    conditions.push(`is_delete = $${conditions.length + 1}`);
    getListValues.push(isDeleted);
    getTotalValues.push(isDeleted);
    const { empId, empName, empEmail, empStatus } = params;
    if (empId) {
      conditions.push(`emp_id = $${conditions.length + 1}`);
      getListValues.push(empId);
      getTotalValues.push(empId);
    }
    if (empName) {
      conditions.push(`emp_name LIKE $${conditions.length + 1}`);
      getListValues.push(`%${empName}%`);
      getTotalValues.push(`%${empName}%`);
    }
    if (empEmail) {
      conditions.push(`emp_email = $${conditions.length + 1}`);
      getListValues.push(empEmail);
      getTotalValues.push(empEmail);
    }
    if (empStatus) {
      conditions.push(`emp_status = $${conditions.length + 1}`);
      getListValues.push(empStatus);
      getTotalValues.push(empStatus);
    }
    if (conditions.length > 0) {
      const whereSql = ` WHERE ${conditions.join(' AND ')}`;
      getListSql += whereSql;
      getTotalSql += whereSql;
    }
    // 生成 LIMIT 分页
    const { pageNum, pageSize } = params;
    getListSql += ` LIMIT $${conditions.length + 1} OFFSET $${conditions.length + 2}`;
    getListValues.push(pageSize, (pageNum - 1) * pageSize);
    try {
      const [listResult, totalResult] = await Promise.all([
        Database.query({ sql: getListSql, values: getListValues }),
        Database.query({ sql: getTotalSql, values: getTotalValues }),
      ]);
      return {
        list: listResult.rows.map(item => {
          const newItem: Record<string, unknown> = {};
          Object.keys(item).forEach(key => {
            const newKey = key.replace(/_([a-z])/g, (_, char) => char.toUpperCase());
            if (newKey === 'createdAt') {
              newItem.createTime = item[key] && dayjs(item[key]).format('YYYY-MM-DD HH:mm:ss');
            } else if (newKey === 'modifiedAt') {
              newItem.modifyTime = item[key] && dayjs(item[key]).format('YYYY-MM-DD HH:mm:ss');
            } else {
              newItem[newKey] = item[key];
            }
          });
          return newItem;
        }),
        pageNum: Number(pageNum),
        pageSize: Number(pageSize),
        total: Number(totalResult.rows[0].total),
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * 添加员工
   */
  static async addEmployee(params: AddEmployeeParams): Promise<boolean> {
    try {
      const { empId, empName, empEmail, empStatus, creator } = params;
      const result = await Database.query({
        sql: `INSERT INTO employee_base (emp_id, emp_name, emp_email, emp_status, creator) VALUES ($1, $2, $3, $4, $5)`,
        values: [empId, empName, empEmail, empStatus, creator],
      });
      return Number(result.rowCount) > 0;
    } catch (error) {
      throw error;
    }
  }

  /**
   * 删除员工（软删除）
   */
  static async delEmployee(params: DelEmployeeParams): Promise<boolean> {
    try {
      const result = await Database.query({
        sql: `UPDATE employee_base SET is_delete = $1 WHERE emp_id = $2`,
        values: [true, params.empId],
      });
      return Number(result.rowCount) > 0;
    } catch (error) {
      throw error;
    }
  }
}
