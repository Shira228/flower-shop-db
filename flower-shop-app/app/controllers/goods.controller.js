const db = require("../models");
const Goods = db.goods;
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
