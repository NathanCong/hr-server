import Database from '@/utils/Database';
import dayjs from 'dayjs';

export interface SearchEmployeesParams {
  empId?: string;
  empName?: string;
  empEmail?: string;
  empStatus?: number;
  pageNum: number;
  pageSize: number;
  [key: string]: unknown;
}

interface SearchEmployeesResult {
  list: Array<unknown>;
  pageNum: number;
  pageSize: number;
  total: number;
}

export interface InsertEmployeeParams {
  empId: string;
  empName: string;
  empEmail: string;
  empStatus: number;
  creator: string;
  [key: string]: unknown;
}

export default class HRService {
  /**
   * 查询员工
   */
  static async searchEmployees(params: SearchEmployeesParams): Promise<SearchEmployeesResult> {
    // 生成基础 SQL 语句
    let sql1 = 'SELECT * FROM employee_base';
    let sql2 = 'SELECT COUNT(*) as total FROM employee_base';
    const conditions: string[] = [];
    const values1: Array<unknown> = [];
    const values2: Array<unknown> = [];
    // 生成 WHERE 查询条件
    const isDeleted = false;
    conditions.push(`is_delete = $${conditions.length + 1}`);
    values1.push(isDeleted);
    values2.push(isDeleted);
    const { empId, empName, empEmail, empStatus } = params;
    if (empId) {
      conditions.push(`emp_id = $${conditions.length + 1}`);
      values1.push(empId);
      values2.push(empId);
    }
    if (empName) {
      conditions.push(`emp_name LIKE $${conditions.length + 1}`);
      values1.push(`%${empName}%`);
      values2.push(`%${empName}%`);
    }
    if (empEmail) {
      conditions.push(`emp_email = $${conditions.length + 1}`);
      values1.push(empEmail);
      values2.push(empEmail);
    }
    if (empStatus) {
      conditions.push(`emp_status = $${conditions.length + 1}`);
      values1.push(empStatus);
      values2.push(empStatus);
    }
    if (conditions.length > 0) {
      const whereSql = ` WHERE ${conditions.join(' AND ')}`;
      sql1 += whereSql;
      sql2 += whereSql;
    }
    // 生成 LIMIT 分页
    const { pageNum, pageSize } = params;
    sql1 += ` LIMIT $${conditions.length + 1} OFFSET $${conditions.length + 2}`;
    values1.push(pageSize, (pageNum - 1) * pageSize);
    try {
      const [result1, result2] = await Promise.all([
        Database.query({ sql: sql1, values: values1 }),
        Database.query({ sql: sql2, values: values2 }),
      ]);
      return {
        list: result1.rows.map(item => {
          const newItem: Record<string, unknown> = {};
          Object.keys(item).forEach(key => {
            const newItemKey = key.replace(/_([a-z])/g, (_, char) => char.toUpperCase());
            const itemValue = item[key];
            if (['createdAt', 'modifiedAt'].includes(newItemKey)) {
              newItem[newItemKey] = itemValue && dayjs(itemValue).format('YYYY-MM-DD HH:mm:ss');
              return;
            }
            newItem[newItemKey] = itemValue;
          });
          return newItem;
        }),
        pageNum: Number(pageNum),
        pageSize: Number(pageSize),
        total: Number(result2.rows[0].total),
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * 添加员工
   */
  static async insertEmployee(params: InsertEmployeeParams): Promise<boolean> {
    try {
      const { empId, empName, empEmail, empStatus, creator } = params;
      const { rowCount } = await Database.query({
        sql: `INSERT INTO employee_base (emp_id, emp_name, emp_email, emp_status, creator)
              VALUES ($1, $2, $3, $4, $5)`,
        values: [empId, empName, empEmail, empStatus, creator],
      });
      return Number(rowCount) > 0;
    } catch (error) {
      throw error;
    }
  }

  /**
   * 删除员工（软删除）
   */
  static async deleteEmployee(empId: string): Promise<boolean> {
    try {
      const { rowCount } = await Database.query({
        sql: `UPDATE employee_base
              SET is_delete = $1
              WHERE emp_id = $2`,
        values: [true, empId],
      });
      return Number(rowCount) > 0;
    } catch (error) {
      throw error;
    }
  }
}
