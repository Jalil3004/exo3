const { Router } = require('express');
const ctrl = require('../controllers/taskController');
const { requireAuth } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const {
  createTaskSchema,
  updateTaskSchema,
  assignTaskSchema,
} = require('../middleware/taskSchemas');

const router = Router();

router.use(requireAuth);

router.get('/', ctrl.list);
router.get('/:id', ctrl.getOne);
router.post('/', validate(createTaskSchema), ctrl.create);
router.patch('/:id', validate(updateTaskSchema), ctrl.update);
router.delete('/:id', ctrl.remove);
router.post('/:id/assign', validate(assignTaskSchema), ctrl.assign);

module.exports = router;
