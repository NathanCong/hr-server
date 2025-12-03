import type { DatabaseTableColumn } from '@/utils/Database';

/**
 * 员工基础表
 */
export default class EmployeeBaseTable {
  /**
   * 表名
   */
  static readonly name = 'employee_base';

  /**
   * 表结构
   */
  static readonly columns: DatabaseTableColumn[] = [
    {
      columnName: 'id',
      columnType: 'SERIAL',
      isPrimaryKey: true,
    },
    {
      columnName: 'is_delete',
      columnType: 'BOOLEAN',
      isNotNull: true,
      defaultValue: 'false',
    },
    {
      columnName: 'emp_id',
      columnType: 'VARCHAR(100)',
      isUnique: true,
      isNotNull: true,
    },
    {
      columnName: 'emp_name',
      columnType: 'VARCHAR(100)',
      isNotNull: true,
    },
    {
      columnName: 'emp_email',
      columnType: 'VARCHAR(100)',
      isUnique: true,
      isNotNull: true,
    },
    {
      columnName: 'emp_status',
      columnType: 'SMALLINT',
      isNotNull: true,
    },
    {
      columnName: 'creator',
      columnType: 'VARCHAR(100)',
      isNotNull: true,
    },
    {
      columnName: 'created_at',
      columnType: 'TIMESTAMP',
      isNotNull: true,
      defaultValue: 'CURRENT_TIMESTAMP',
    },
    {
      columnName: 'modifier',
      columnType: 'VARCHAR(100)',
    },
    {
      columnName: 'modified_at',
      columnType: 'TIMESTAMP',
    },
  ];

  /**
   * 表数据
   */
  static readonly values = [
    {
      emp_id: 'HE0001',
      emp_name: '丛雨楠',
      emp_email: 'congyunan@126.com',
      emp_status: 2,
      creator: 'System',
    },
  ];
}
