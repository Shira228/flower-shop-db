module.exports = app => {
  const controller = require("../controllers/customer.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Customer:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         fullName:
   *           type: string
   *           example: Петрова Анна
   *         phone:
   *           type: string
   *           example: "+79009876543"
   *         email:
   *           type: string
   *           example: anna@example.com
   */

  /**
   * @swagger
   * /api/customers:
   *   post:
   *     tags: [Customer]
   *     summary: Create a new Customer
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Customer'
   *     responses:
   *       200:
   *         description: Customer created
   */
  router.post("/", controller.create);

  /**
   * @swagger
   * /api/customers:
   *   get:
   *     tags: [Customer]
   *     summary: Retrieve all customers
   *     responses:
   *       200:
   *         description: List of customers
   */
  router.get("/", controller.findAll);

  /**
   * @swagger
   * /api/customers/{id}:
   *   get:
   *     tags: [Customer]
   *     summary: Retrieve a customer by id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Customer object
   */
  router.get("/:id", controller.findOne);

  /**
   * @swagger
   * /api/customers/{id}:
   *   put:
   *     tags: [Customer]
   *     summary: Update a customer by id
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
   *             $ref: '#/components/schemas/Customer'
   *     responses:
   *       200:
   *         description: Customer updated
   */
  router.put("/:id", controller.update);

  /**
   * @swagger
   * /api/customers/{id}:
   *   delete:
   *     tags: [Customer]
   *     summary: Delete a customer by id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Customer deleted
   */
  router.delete("/:id", controller.delete);

  /**
   * @swagger
   * /api/customers:
   *   delete:
   *     tags: [Customer]
   *     summary: Delete all customers
   *     responses:
   *       200:
   *         description: All customers deleted
   */
  router.delete("/", controller.deleteAll);

  app.use("/api/customers", router);
  console.log("router for /api/customers initialized");
};
