module.exports = app => {
  const controller = require("../controllers/pricelistitem.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     PriceListItem:
   *       type: object
   *       properties:
   *         priceListId:
   *           type: integer
   *           example: 1
   *         goodsId:
   *           type: integer
   *           example: 1
   *         price:
   *           type: number
   *           example: 350.00
   */

  /**
   * @swagger
   * /api/pricelistitems:
   *   post:
   *     tags: [PriceListItem]
   *     summary: Create a PriceListItem
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/PriceListItem'
   *     responses:
   *       200:
   *         description: PriceListItem created
   */
  router.post("/", controller.create);

  /**
   * @swagger
   * /api/pricelistitems:
   *   get:
   *     tags: [PriceListItem]
   *     summary: Retrieve all PriceListItem records
   *     responses:
   *       200:
   *         description: List of price list items
   */
  router.get("/", controller.findAll);

  /**
   * @swagger
   * /api/pricelistitems/{priceListId}/{goodsId}:
   *   get:
   *     tags: [PriceListItem]
   *     summary: Retrieve a PriceListItem by composite key
   *     parameters:
   *       - in: path
   *         name: priceListId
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
   *         description: PriceListItem object
   */
  router.get("/:priceListId/:goodsId", controller.findOne);

  /**
   * @swagger
   * /api/pricelistitems/{priceListId}/{goodsId}:
   *   put:
   *     tags: [PriceListItem]
   *     summary: Update a PriceListItem by composite key
   *     parameters:
   *       - in: path
   *         name: priceListId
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
   *             $ref: '#/components/schemas/PriceListItem'
   *     responses:
   *       200:
   *         description: PriceListItem updated
   */
  router.put("/:priceListId/:goodsId", controller.update);

  /**
   * @swagger
   * /api/pricelistitems/{priceListId}/{goodsId}:
   *   delete:
   *     tags: [PriceListItem]
   *     summary: Delete a PriceListItem by composite key
   *     parameters:
   *       - in: path
   *         name: priceListId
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
   *         description: PriceListItem deleted
   */
  router.delete("/:priceListId/:goodsId", controller.delete);

  /**
   * @swagger
   * /api/pricelistitems:
   *   delete:
   *     tags: [PriceListItem]
   *     summary: Delete all PriceListItem records
   *     responses:
   *       200:
   *         description: All items deleted
   */
  router.delete("/", controller.deleteAll);

  app.use("/api/pricelistitems", router);
  console.log("router for /api/pricelistitems initialized");
};
