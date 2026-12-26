module.exports = app => {
  const controller = require("../controllers/pricelist.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     PriceList:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         category:
   *           type: string
   *           example: Обычный
   *         plDate:
   *           type: string
   *           example: "2026-12-26"
   */

  /**
   * @swagger
   * /api/pricelists/{id}/goods:
   *   get:
   *     tags: [PriceList]
   *     summary: Get all goods in a price list
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: List of goods in price list
   */
  router.get("/:id/goods", controller.getGoods);

  /**
   * @swagger
   * /api/pricelists:
   *   post:
   *     tags: [PriceList]
   *     summary: Create a new PriceList
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/PriceList'
   *     responses:
   *       200:
   *         description: PriceList created
   */
  router.post("/", controller.create);

  /**
   * @swagger
   * /api/pricelists:
   *   get:
   *     tags: [PriceList]
   *     summary: Retrieve all PriceList records
   *     responses:
   *       200:
   *         description: List of price lists
   */
  router.get("/", controller.findAll);

  /**
   * @swagger
   * /api/pricelists/{id}:
   *   get:
   *     tags: [PriceList]
   *     summary: Retrieve a single PriceList by id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: PriceList object
   */
  router.get("/:id", controller.findOne);

  /**
   * @swagger
   * /api/pricelists/{id}:
   *   put:
   *     tags: [PriceList]
   *     summary: Update a PriceList by id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/PriceList'
   *     responses:
   *       200:
   *         description: PriceList updated
   */
  router.put("/:id", controller.update);

  /**
   * @swagger
   * /api/pricelists/{id}:
   *   delete:
   *     tags: [PriceList]
   *     summary: Delete a PriceList by id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: PriceList deleted
   */
  router.delete("/:id", controller.delete);

  /**
   * @swagger
   * /api/pricelists:
   *   delete:
   *     tags: [PriceList]
   *     summary: Delete all PriceList records
   *     responses:
   *       200:
   *         description: All price lists deleted
   */
  router.delete("/", controller.deleteAll);

  app.use("/api/pricelists", router);
  console.log("router for /api/pricelists initialized");
};
