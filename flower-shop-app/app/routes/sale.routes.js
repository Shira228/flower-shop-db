module.exports = app => {
  const controller = require("../controllers/sale.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Sale:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         priceListId:
   *           type: integer
   *           example: 1
   *         customerId:
   *           type: integer
   *           nullable: true
   *           example: 1
   *         sellerId:
   *           type: integer
   *           example: 1
   *         cashierId:
   *           type: integer
   *           nullable: true
   *           example: 2
   *         issuerId:
   *           type: integer
   *           nullable: true
   *           example: 3
   *         saleDate:
   *           type: string
   *           example: "2026-12-26"
   *         issueTime:
   *           type: string
   *           example: "10:00:00"
   *         paymentTime:
   *           type: string
   *           nullable: true
   *           example: "10:15:00"
   *         receiptTime:
   *           type: string
   *           nullable: true
   *           example: "10:20:00"
   *         discount:
   *           type: number
   *           example: 0
   */

  /**
   * @swagger
   * /api/sales/by-customer/{customerId}:
   *   get:
   *     tags: [Sale]
   *     summary: Get all sales for a customer
   *     parameters:
   *       - in: path
   *         name: customerId
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: List of sales
   */
  router.get("/by-customer/:customerId", controller.getByCustomer);

  /**
   * @swagger
   * /api/sales/{id}/items:
   *   get:
   *     tags: [Sale]
   *     summary: Get all items for a sale
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: List of sale items
   */
  router.get("/:id/items", controller.getItems);

  /**
   * @swagger
   * /api/sales:
   *   post:
   *     tags: [Sale]
   *     summary: Create a new Sale
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Sale'
   *     responses:
   *       200:
   *         description: Sale created
   */
  router.post("/", controller.create);

  /**
   * @swagger
   * /api/sales:
   *   get:
   *     tags: [Sale]
   *     summary: Retrieve all sales
   *     responses:
   *       200:
   *         description: List of sales
   */
  router.get("/", controller.findAll);

  /**
   * @swagger
   * /api/sales/{id}:
   *   get:
   *     tags: [Sale]
   *     summary: Retrieve a single Sale by id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Sale object
   */
  router.get("/:id", controller.findOne);

  /**
   * @swagger
   * /api/sales/{id}:
   *   put:
   *     tags: [Sale]
   *     summary: Update a Sale by id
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
   *             $ref: '#/components/schemas/Sale'
   *     responses:
   *       200:
   *         description: Sale updated
   */
  router.put("/:id", controller.update);

  /**
   * @swagger
   * /api/sales/{id}:
   *   delete:
   *     tags: [Sale]
   *     summary: Delete a Sale by id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Sale deleted
   */
  router.delete("/:id", controller.delete);

  /**
   * @swagger
   * /api/sales:
   *   delete:
   *     tags: [Sale]
   *     summary: Delete all sales
   *     responses:
   *       200:
   *         description: All sales deleted
   */
  router.delete("/", controller.deleteAll);

  app.use("/api/sales", router);
  console.log("router for /api/sales initialized");
};
