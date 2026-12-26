module.exports = app => {
  const controller = require("../controllers/goods.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Goods:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         name:
   *           type: string
   *           example: Роза Freedom
   *         article:
   *           type: string
   *           example: RF-001
   *         goodsGroupId:
   *           type: integer
   *           example: 2
   *         country:
   *           type: string
   *           example: Эквадор
   *         freshDays:
   *           type: integer
   *           example: 10
   *         unit:
   *           type: string
   *           example: шт
   *         description:
   *           type: string
   *           example: Крупный красный бутон
   */

  /**
   * @swagger
   * /api/goods/paged:
   *   get:
   *     tags: [Goods]
   *     summary: Retrieve a paged list of goods
   *     parameters:
   *       - in: query
   *         name: page
   *         required: false
   *         schema:
   *           type: integer
   *           default: 1
   *       - in: query
   *         name: size
   *         required: false
   *         schema:
   *           type: integer
   *           default: 10
   *     responses:
   *       200:
   *         description: Paged goods list
   */
  router.get("/paged", controller.findAllPaged);

  /**
   * @swagger
   * /api/goods/by-group/{groupId}:
   *   get:
   *     tags: [Goods]
   *     summary: Retrieve all goods in a group
   *     parameters:
   *       - in: path
   *         name: groupId
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: List of goods in group
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Goods'
   */
  router.get("/by-group/:groupId", controller.getByGroup);

  /**
   * @swagger
   * /api/goods/{id}/goodsgroupname:
   *   get:
   *     tags: [Goods]
   *     summary: Get goods group name by goods id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Group name JSON
   */
  router.get("/:id/goodsgroupname", controller.getGoodsGroupName);

  /**
   * @swagger
   * /api/goods/{id}/goodsgroup:
   *   get:
   *     tags: [Goods]
   *     summary: Get full GoodsGroup object by goods id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: GoodsGroup object
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/GoodsGroup'
   */
  router.get("/:id/goodsgroup", controller.getGoodsGroup);

  /**
   * @swagger
   * /api/goods:
   *   post:
   *     tags: [Goods]
   *     summary: Create a new Goods record
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Goods'
   *     responses:
   *       200:
   *         description: Goods created
   */
  router.post("/", controller.create);

  /**
   * @swagger
   * /api/goods:
   *   get:
   *     tags: [Goods]
   *     summary: Retrieve a list of all goods
   *     parameters:
   *       - in: query
   *         name: name
   *         required: false
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: A list of goods
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Goods'
   */
  router.get("/", controller.findAll);

  /**
   * @swagger
   * /api/goods/{id}:
   *   get:
   *     tags: [Goods]
   *     summary: Retrieve a single Goods item by id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Goods object
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Goods'
   */
  router.get("/:id", controller.findOne);

  /**
   * @swagger
   * /api/goods/{id}:
   *   put:
   *     tags: [Goods]
   *     summary: Update a Goods item by id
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
   *             $ref: '#/components/schemas/Goods'
   *     responses:
   *       200:
   *         description: Goods updated
   */
  router.put("/:id", controller.update);

  /**
   * @swagger
   * /api/goods/{id}:
   *   delete:
   *     tags: [Goods]
   *     summary: Delete a Goods item by id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Goods deleted
   */
  router.delete("/:id", controller.delete);

  /**
   * @swagger
   * /api/goods:
   *   delete:
   *     tags: [Goods]
   *     summary: Delete all Goods items
   *     responses:
   *       200:
   *         description: All goods deleted
   */
  router.delete("/", controller.deleteAll);

  app.use("/api/goods", router);
  console.log("router for /api/goods initialized");
};
