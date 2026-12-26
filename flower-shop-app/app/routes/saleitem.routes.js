module.exports = app => {
  const controller = require("../controllers/saleitem.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     SaleItem:
   *       type: object
   *       properties:
   *         saleId:
   *           type: integer
   *           example: 1
   *         goodsId:
   *           type: integer
   *           example: 1
   *         qty:
   *           type: integer
   *           example: 5
   */

  /**
   * @swagger
   * /api/saleitems:
   *   post:
   *     tags: [SaleItem]
   *     summary: Create a new SaleItem
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/SaleItem'
   *     responses:
   *       200:
   *         description: SaleItem created
   */
  router.post("/", controller.create);

  /**
   * @swagger
   * /api/saleitems:
   *   get:
   *     tags: [SaleItem]
   *     summary: Retrieve all SaleItem records
   *     responses:
   *       200:
   *         description: List of sale items
   */
  router.get("/", controller.findAll);

  /**
   * @swagger
   * /api/saleitems/{saleId}/{goodsId}:
   *   get:
   *     tags: [SaleItem]
   *     summary: Retrieve a SaleItem by composite key
   *     parameters:
   *       - in: path
   *         name: saleId
   *         required: true
   *         schema:
   *           type: integer
   *       - in: path
   *         name: goodsId
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: SaleItem object
   */
  router.get("/:saleId/:goodsId", controller.findOne);

  /**
   * @swagger
   * /api/saleitems/{saleId}/{goodsId}:
   *   put:
   *     tags: [SaleItem]
   *     summary: Update a SaleItem by composite key
   *     parameters:
   *       - in: path
   *         name: saleId
   *         required: true
   *         schema:
   *           type: integer
   *       - in: path
   *         name: goodsId
   *         required: true
   *         schema:
   *           type: integer
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/SaleItem'
   *     responses:
   *       200:
   *         description: SaleItem updated
   */
  router.put("/:saleId/:goodsId", controller.update);

  /**
   * @swagger
   * /api/saleitems/{saleId}/{goodsId}:
   *   delete:
   *     tags: [SaleItem]
   *     summary: Delete a SaleItem by composite key
   *     parameters:
   *       - in: path
   *         name: saleId
   *         required: true
   *         schema:
   *           type: integer
   *       - in: path
   *         name: goodsId
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: SaleItem deleted
   */
  router.delete("/:saleId/:goodsId", controller.delete);

  /**
   * @swagger
   * /api/saleitems:
   *   delete:
   *     tags: [SaleItem]
   *     summary: Delete all SaleItem records
   *     responses:
   *       200:
   *         description: All sale items deleted
   */
  router.delete("/", controller.deleteAll);

  app.use("/api/saleitems", router);
  console.log("router for /api/saleitems initialized");
};
