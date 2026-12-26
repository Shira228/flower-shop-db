module.exports = app => {
  const controller = require("../controllers/goodsgroup.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     GoodsGroup:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         name:
   *           type: string
   *           example: Розы
   *         description:
   *           type: string
   *           example: Срезанные розы
   *         baseGoodsGroup:
   *           type: integer
   *           nullable: true
   *           example: null
   */

  /**
   * @swagger
   * /api/goodsgroups/{id}/children:
   *   get:
   *     tags: [GoodsGroup]
   *     summary: Get child groups by parent group id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: List of child goods groups
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/GoodsGroup'
   */
  router.get("/:id/children", controller.getChildren);

  /**
   * @swagger
   * /api/goodsgroups:
   *   post:
   *     tags: [GoodsGroup]
   *     summary: Create a new GoodsGroup
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/GoodsGroup'
   *     responses:
   *       200:
   *         description: GoodsGroup created
   */
  router.post("/", controller.create);

  /**
   * @swagger
   * /api/goodsgroups:
   *   get:
   *     tags: [GoodsGroup]
   *     summary: Retrieve all GoodsGroup records
   *     parameters:
   *       - in: query
   *         name: name
   *         required: false
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: List of goods groups
   */
  router.get("/", controller.findAll);

  /**
   * @swagger
   * /api/goodsgroups/{id}:
   *   get:
   *     tags: [GoodsGroup]
   *     summary: Retrieve a single GoodsGroup by id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: GoodsGroup object
   */
  router.get("/:id", controller.findOne);

  /**
   * @swagger
   * /api/goodsgroups/{id}:
   *   put:
   *     tags: [GoodsGroup]
   *     summary: Update a GoodsGroup by id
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
   *             $ref: '#/components/schemas/GoodsGroup'
   *     responses:
   *       200:
   *         description: GoodsGroup updated
   */
  router.put("/:id", controller.update);

  /**
   * @swagger
   * /api/goodsgroups/{id}:
   *   delete:
   *     tags: [GoodsGroup]
   *     summary: Delete a GoodsGroup by id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: GoodsGroup deleted
   */
  router.delete("/:id", controller.delete);

  /**
   * @swagger
   * /api/goodsgroups:
   *   delete:
   *     tags: [GoodsGroup]
   *     summary: Delete all GoodsGroup records
   *     responses:
   *       200:
   *         description: All goods groups deleted
   */
  router.delete("/", controller.deleteAll);

  app.use("/api/goodsgroups", router);
  console.log("router for /api/goodsgroups initialized");
};
