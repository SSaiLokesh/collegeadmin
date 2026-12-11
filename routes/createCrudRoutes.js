const express = require('express');
function createCrudRoutes(controller) {
  const router = express.Router();
  router.route('/').post(controller.create).get(controller.list);
  router.route('/:id').get(controller.get).put(controller.update).delete(controller.remove);
  return router;
}
module.exports = createCrudRoutes;
