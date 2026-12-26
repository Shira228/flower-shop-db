const db = require("../models");
const GoodsGroup = db.goodsGroup;
const { QueryTypes } = require("sequelize");
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  if (!req.body.name) {
    res.status(400).send({ message: "Field 'name' can not be empty!" });
    return;
  }

  const goodsGroup = {
    name: req.body.name,
    description: req.body.description,
    baseGoodsGroup: req.body.baseGoodsGroup ?? null
  };

  GoodsGroup.create(goodsGroup)
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the GoodsGroup."
      });
    });
};

exports.findAll = (req, res) => {
  const name = req.query.name;
  const condition = name ? { name: { [Op.iLike]: `%${name}%` } } : null;

  GoodsGroup.findAll({ where: condition })
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving goods groups."
      });
    });
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  GoodsGroup.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find GoodsGroup with id=${id}.` });
    })
    .catch(() => {
      res.status(500).send({ message: "Error retrieving GoodsGroup with id=" + id });
    });
};

exports.update = (req, res) => {
  const id = req.params.id;

  GoodsGroup.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "GoodsGroup was updated successfully." });
      else res.send({ message: `Cannot update GoodsGroup with id=${id}.` });
    })
    .catch(() => {
      res.status(500).send({ message: "Error updating GoodsGroup with id=" + id });
    });
};

exports.delete = (req, res) => {
  const id = req.params.id;

  GoodsGroup.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "GoodsGroup was deleted successfully!" });
      else res.send({ message: `Cannot delete GoodsGroup with id=${id}.` });
    })
    .catch(() => {
      res.status(500).send({ message: "Could not delete GoodsGroup with id=" + id });
    });
};

exports.deleteAll = (req, res) => {
  GoodsGroup.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} GoodsGroup were deleted successfully!` }))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all GoodsGroup."
      });
    });
};

// ЛР 12 (4): Получить все подгруппы заданной группы (маппинг на модель GoodsGroup)
exports.getChildren = (req, res) => {
  const id = req.params.id;

  db.sequelize
    .query(
      "SELECT gg.* FROM goodsgroups gg WHERE gg.base_goods_group = :id ORDER BY gg.id",
      {
        model: GoodsGroup,
        mapToModel: true,
        replacements: { id: id },
        type: QueryTypes.SELECT
      }
    )
    .then(result => res.send(result))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting child groups."
      });
    });
};
