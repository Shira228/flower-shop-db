module.exports = app => {
  const controller = require("../controllers/goods.controller.js");
  var router = require("express").Router();

  // Нестандартные запросы ЛР 12
  router.get("/by-group/:groupId", controller.getByGroup);
  router.get("/:id/goodsgroupname", controller.getGoodsGroupName);
  router.get("/:id/goodsgroup", controller.getGoodsGroup);

  // Стандартные CRUD-маршруты
  router.post("/", controller.create);
  router.get("/", controller.findAll);
  router.get("/:id", controller.findOne);
  router.put("/:id", controller.update);
  router.delete("/:id", controller.delete);
  router.delete("/", controller.deleteAll);

  app.use("/api/goods", router);
  console.log("router for /api/goods initialized");
};
