import Database from '@/utils/Database';

export default class TestService {
  static async index() {
    // 执行数据库查询
    return await Database.query({ sql: 'SELECT now();' });
  }
}
