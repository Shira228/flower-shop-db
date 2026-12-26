module.exports = app => {
  const controller = require("../controllers/goodsgroup.controller.js");
  var router = require("express").Router();

  // Нестандартный запрос ЛР 12
  router.get("/:id/children", controller.getChildren);

  // Стандартные CRUD-маршруты
  router.post("/", controller.create);
  router.get("/", controller.findAll);
  router.get("/:id", controller.findOne);
  router.put("/:id", controller.update);
  router.delete("/:id", controller.delete);
  router.delete("/", controller.deleteAll);

  app.use("/api/goodsgroups", router);
  console.log("router for /api/goodsgroups initialized");
};
