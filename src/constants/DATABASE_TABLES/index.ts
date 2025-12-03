import EmployeeBaseTable from './EmployeeBaseTable';
import type { DatabaseTable } from '@/utils/Database';

const DATABASE_TABLES: Array<DatabaseTable> = [
  {
    tableName: EmployeeBaseTable.name,
    tableColumns: EmployeeBaseTable.columns,
    tableValues: EmployeeBaseTable.values,
  },
];

export default DATABASE_TABLES;
