import { Client } from 'pg';
import type { Client as PgClient } from 'pg';

let currentClient: PgClient | null = null;

async function connect() {
  try {
    // 断开之前的连接（如果存在）
    if (currentClient) {
      await currentClient.end();
      currentClient = null;
    }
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
    const res = await currentClient.query(`
      SELECT EXISTS(
        SELECT datname
        FROM pg_catalog.pg_database
        WHERE datname = '${process.env.DATABASE_NAME}'
      );
    `);
    // 如果数据库不存在则创建
    if (!res.rows[0].exists) {
      await currentClient.query(`CREATE DATABASE "${process.env.DATABASE_NAME}";`);
    }
    await currentClient.end();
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

export async function query(sql: string) {
  try {
    await connect();
    if (currentClient) {
      const res = await currentClient.query(sql);
      return res;
    }
  } catch (error) {
    throw error;
  } finally {
    try {
      if (currentClient) {
        await currentClient.end();
      }
    } catch (error) {
      throw error;
    }
  }
}
