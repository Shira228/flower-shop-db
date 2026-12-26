module.exports = app => {
  const controller = require("../controllers/sale.controller.js");
  var router = require("express").Router();

  // Нестандартные запросы ЛР 12
  router.get("/by-customer/:customerId", controller.getByCustomer);
  router.get("/:id/items", controller.getItems);

  // Стандартные CRUD-маршруты
  router.post("/", controller.create);
  router.get("/", controller.findAll);
  router.get("/:id", controller.findOne);
  router.put("/:id", controller.update);
  router.delete("/:id", controller.delete);
  router.delete("/", controller.deleteAll);

  app.use("/api/sales", router);
  console.log("router for /api/sales initialized");
};
