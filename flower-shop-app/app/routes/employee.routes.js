module.exports = app => {
  const controller = require("../controllers/employee.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Employee:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         fullName:
   *           type: string
   *           example: Иванов Иван
   *         position:
   *           type: string
   *           example: Флорист
   *         phone:
   *           type: string
   *           example: "+79001234567"
   */

  /**
   * @swagger
   * /api/employees:
   *   post:
   *     tags: [Employee]
   *     summary: Create a new Employee
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Employee'
   *     responses:
   *       200:
   *         description: Employee created
   */
  router.post("/", controller.create);

  /**
   * @swagger
   * /api/employees:
   *   get:
   *     tags: [Employee]
   *     summary: Retrieve all employees
   *     responses:
   *       200:
   *         description: List of employees
   */
  router.get("/", controller.findAll);

  /**
   * @swagger
   * /api/employees/{id}:
   *   get:
   *     tags: [Employee]
   *     summary: Retrieve an employee by id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Employee object
   */
  router.get("/:id", controller.findOne);

  /**
   * @swagger
   * /api/employees/{id}:
   *   put:
   *     tags: [Employee]
   *     summary: Update an employee by id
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
   *             $ref: '#/components/schemas/Employee'
   *     responses:
   *       200:
   *         description: Employee updated
   */
  router.put("/:id", controller.update);

  /**
   * @swagger
   * /api/employees/{id}:
   *   delete:
   *     tags: [Employee]
   *     summary: Delete an employee by id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Employee deleted
   */
  router.delete("/:id", controller.delete);

  /**
   * @swagger
   * /api/employees:
   *   delete:
   *     tags: [Employee]
   *     summary: Delete all employees
   *     responses:
   *       200:
   *         description: All employees deleted
   */
  router.delete("/", controller.deleteAll);

  app.use("/api/employees", router);
  console.log("router for /api/employees initialized");
};
