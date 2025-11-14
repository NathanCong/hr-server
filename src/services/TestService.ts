import { query } from '@/utils/database';

export default class TestService {
  static async index() {
    return await query('SELECT now();');
  }
}
