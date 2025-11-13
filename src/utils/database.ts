import { Client } from 'pg';
import type { Client as PgClient } from 'pg';

let currentClient: PgClient | null = null;

async function createDatabaseIfNotExists(databaseName: string) {
  try {
    // 连接到默认数据库
    currentClient = new Client({
      host: process.env.DATABASE_HOST,
      port: Number(process.env.DATABASE_PORT),
      user: process.env.DATABASE_USER,
      password: process.env.DATABASE_PASSWORD,
      database: 'postgres', // 默认数据库
    });
    await currentClient.connect();
    // 检查数据库是否存在
    const sql = `
      SELECT EXISTS (
        SELECT datname
        FROM pg_catalog.pg_database
        WHERE datname = $1
      );
    `;
    const res = await currentClient.query(sql, [databaseName]);
    // 如果数据库不存在则创建
    if (!res.rows[0].exists) {
      await currentClient.query(`CREATE DATABASE "${databaseName}";`);
    }
    // 断开连接
    await currentClient.end();
    currentClient = null;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

async function connect() {
  try {
    // 断开之前的连接（如果存在）
    if (currentClient) {
      await currentClient.end();
      currentClient = null;
    }
    // 创建数据库（如果它不存在）
    await createDatabaseIfNotExists(process.env.DATABASE_NAME || 'postgres');
    // 连接到目标数据库
    currentClient = new Client({
      host: process.env.DATABASE_HOST,
      port: Number(process.env.DATABASE_PORT),
      user: process.env.DATABASE_USER,
      password: process.env.DATABASE_PASSWORD,
      database: process.env.DATABASE_NAME,
    });
    await currentClient.connect();
  } catch (error) {
    throw error;
  }
}

export async function createTableIfNotExists(
  tableName: string,
  tableColumns: Array<DatabaseTableColumn>
) {
  try {
    // 创建数据库连接
    await connect();
    // 检测客户端对象
    if (!currentClient) {
      return;
    }
    // 查询数据表
    const sql = `
      SELECT EXISTS (
        SELECT 1
        FROM information_schema.tables
        WHERE table_schema = 'public'
        AND table_name = $1
      );
    `;
    const res = await currentClient.query(sql, [tableName]);
    // 如果数据库不存在则创建
    if (!res.rows[0].exists) {
      const tableColumnsSql = tableColumns
        .map((item: DatabaseTableColumn) => {
          const { columnName, columnType, isPrimaryKey, isUnique, isNotNull, defaultValue } = item;
          let columnSql = `${columnName} ${columnType}`;
          if (isPrimaryKey) {
            columnSql += ' PRIMARY KEY';
          }
          if (isUnique) {
            columnSql += ' UNIQUE';
          }
          if (isNotNull) {
            columnSql += ' NOT NULL';
          }
          if (defaultValue) {
            columnSql += ` DEFAULT ${defaultValue}`;
          }
          return columnSql;
        })
        .join(', ');
      await currentClient.query(`CREATE TABLE "${tableName}" (${tableColumnsSql});`);
    }
    // 关闭数据库连接
    await currentClient.end();
    currentClient = null;
  } catch (error) {
    throw error;
  }
}

export async function query(sql: string, values?: string[]) {
  let res = null;
  try {
    // 创建数据库连接
    await connect();
    // 检测客户端对象
    if (!currentClient) {
      return res;
    }
    // 执行 sql 查询
    res = await currentClient.query(sql, values);
    // 关闭数据库连接
    await currentClient.end();
    currentClient = null;
    // 返回查询结果
    return res;
  } catch (error) {
    throw error;
  }
}
