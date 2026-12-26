module.exports = app => {
  const controller = require("../controllers/pricelistitem.controller.js");
  var router = require("express").Router();

  router.post("/", controller.create);
  router.get("/", controller.findAll);
  router.get("/:priceListId/:goodsId", controller.findOne);
  router.put("/:priceListId/:goodsId", controller.update);
  router.delete("/:priceListId/:goodsId", controller.delete);
  router.delete("/", controller.deleteAll);

  app.use("/api/pricelistitems", router);
  console.log("router for /api/pricelistitems initialized");
};
