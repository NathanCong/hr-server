import Router from '@koa/router';
import TestController from '@/controllers/TestController';

const router = new Router();

// api 测试接口
router.get('/test', TestController.index);

export default router;
