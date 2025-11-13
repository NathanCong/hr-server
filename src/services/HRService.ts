import { createTableIfNotExists, query } from '@/utils/database';

const employeeRegistrationTableColumns: Array<DatabaseTableColumn> = [
  {
    columnName: 'emp_id',
    columnType: 'SERIAL',
    isPrimaryKey: true,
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
    columnName: 'created_at',
    columnType: 'TIMESTAMP',
    defaultValue: 'CURRENT_TIMESTAMP',
  },
];

export default class HRService {
  static async getEmployees() {
    try {
      await createTableIfNotExists('employee_registration', employeeRegistrationTableColumns);
      const res = await query('SELECT * FROM employee_registration');
      return res?.rows;
    } catch (error) {
      throw error;
    }
  }
}
