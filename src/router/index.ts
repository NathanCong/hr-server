import Router from '@koa/router';
import TestController from '@/controllers/TestController';
import HRController from '@/controllers/HRController';

const router = new Router();

// api 测试接口
router.get('/test', TestController.index);

// get 请求
router.get('/getEmployees', HRController.getEmployees);

// post 请求
router.post('/addEmployee', HRController.addEmployee);
router.post('/delEmployee', HRController.delEmployee);

export default router;
