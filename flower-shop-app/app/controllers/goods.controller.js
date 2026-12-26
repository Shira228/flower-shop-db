const db = require("../models");
const Goods = db.goods;
const GoodsGroup = db.goodsGroup;
const { QueryTypes } = require("sequelize");
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  if (!req.body.name || !req.body.article || !req.body.goodsGroupId) {
    res.status(400).send({
      message: "Fields 'name', 'article' and 'goodsGroupId' are required!"
    });
    return;
  }

  const goods = {
    name: req.body.name,
    article: req.body.article,
    goodsGroupId: req.body.goodsGroupId,
    country: req.body.country,
    freshDays: req.body.freshDays,
    unit: req.body.unit || "шт",
    description: req.body.description
  };

  Goods.create(goods)
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the Goods."
      });
    });
};

exports.findAll = (req, res) => {
  const name = req.query.name;
  const condition = name ? { name: { [Op.iLike]: `%${name}%` } } : null;

  Goods.findAll({ where: condition })
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving goods."
      });
    });
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  Goods.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Goods with id=${id}.` });
    })
    .catch(() => {
      res.status(500).send({ message: "Error retrieving Goods with id=" + id });
    });
};

exports.update = (req, res) => {
  const id = req.params.id;

  Goods.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Goods was updated successfully." });
      else res.send({ message: `Cannot update Goods with id=${id}.` });
    })
    .catch(() => {
      res.status(500).send({ message: "Error updating Goods with id=" + id });
    });
};

exports.delete = (req, res) => {
  const id = req.params.id;

  Goods.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Goods was deleted successfully!" });
      else res.send({ message: `Cannot delete Goods with id=${id}.` });
    })
    .catch(() => {
      res.status(500).send({ message: "Could not delete Goods with id=" + id });
    });
};

exports.deleteAll = (req, res) => {
  Goods.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} Goods were deleted successfully!` }))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all goods."
      });
    });
};

// ЛР 12 (1): Получить название категории товара с заданным id
exports.getGoodsGroupName = (req, res) => {
  const id = req.params.id;

  db.sequelize
    .query(
      "SELECT gg.name FROM goodsgroups gg LEFT JOIN goods g ON gg.id = g.goods_group_id WHERE g.id = :id",
      {
        replacements: { id: id },
        type: QueryTypes.SELECT
      }
    )
    .then(result => {
      res.send({
        name: result[0] && result[0].name ? result[0].name : "NO_NAME_ERROR"
      });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting goodsgroup name."
      });
    });
};

// ЛР 12 (2): Получить полный объект категории товара с маппингом на модель GoodsGroup
exports.getGoodsGroup = (req, res) => {
  const id = req.params.id;

  db.sequelize
    .query(
      "SELECT gg.* FROM goodsgroups gg LEFT JOIN goods g ON gg.id = g.goods_group_id WHERE g.id = :id",
      {
        model: GoodsGroup,
        mapToModel: true,
        replacements: { id: id },
        type: QueryTypes.SELECT
      }
    )
    .then(result => {
      if (result[0]) res.send(result[0]);
      else res.status(404).send({ message: `GoodsGroup for Goods id=${id} not found.` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting goodsgroup."
      });
    });
};

// ЛР 12 (3): Получить все товары заданной группы (маппинг на модель Goods)
exports.getByGroup = (req, res) => {
  const groupId = req.params.groupId;

  db.sequelize
    .query(
      "SELECT g.* FROM goods g WHERE g.goods_group_id = :groupId ORDER BY g.name",
      {
        model: Goods,
        mapToModel: true,
        replacements: { groupId: groupId },
        type: QueryTypes.SELECT
      }
    )
    .then(result => res.send(result))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting goods by group."
      });
    });
};

// ЛР 13: Постраничная выгрузка товаров (page, size)
exports.findAllPaged = async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const size = parseInt(req.query.size, 10) || 10;
  const offset = (page - 1) * size;

  try {
    const { count, rows } = await Goods.findAndCountAll({
      limit: size,
      offset: offset,
      order: [["id", "ASC"]]
    });

    res.json({
      totalItems: count,
      totalPages: Math.ceil(count / size),
      currentPage: page,
      items: rows
    });
  } catch (error) {
    console.error("Error fetching paged goods:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
