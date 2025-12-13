import Router from '@koa/router';
import HRController from '@/controllers/HRController';

const router = new Router();

// get 请求
router.get('/employee/search', HRController.search);

// post 请求
router.post('/employee/insert', HRController.insert);
router.post('/employee/delete', HRController.delete);

export default router;
