module.exports = app => {
  const controller = require("../controllers/saleitem.controller.js");
  var router = require("express").Router();

  router.post("/", controller.create);
  router.get("/", controller.findAll);
  router.get("/:saleId/:goodsId", controller.findOne);
  router.put("/:saleId/:goodsId", controller.update);
  router.delete("/:saleId/:goodsId", controller.delete);
  router.delete("/", controller.deleteAll);

  app.use("/api/saleitems", router);
  console.log("router for /api/saleitems initialized");
};
