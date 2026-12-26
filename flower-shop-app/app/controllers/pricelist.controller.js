const db = require("../models");
const PriceList = db.priceList;
const Goods = db.goods;
const { QueryTypes } = require("sequelize");
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  if (!req.body.category || !req.body.plDate) {
    res.status(400).send({
      message: "Fields 'category' and 'plDate' are required!"
    });
    return;
  }

  const priceList = {
    category: req.body.category,
    plDate: req.body.plDate
  };

  PriceList.create(priceList)
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the PriceList."
      });
    });
};

exports.findAll = (req, res) => {
  const category = req.query.category;
  const condition = category ? { category: { [Op.iLike]: `%${category}%` } } : null;

  PriceList.findAll({ where: condition })
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving price lists."
      });
    });
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  PriceList.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find PriceList with id=${id}.` });
    })
    .catch(() => {
      res.status(500).send({ message: "Error retrieving PriceList with id=" + id });
    });
};

exports.update = (req, res) => {
  const id = req.params.id;

  PriceList.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "PriceList was updated successfully." });
      else res.send({ message: `Cannot update PriceList with id=${id}.` });
    })
    .catch(() => {
      res.status(500).send({ message: "Error updating PriceList with id=" + id });
    });
};

exports.delete = (req, res) => {
  const id = req.params.id;

  PriceList.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "PriceList was deleted successfully!" });
      else res.send({ message: `Cannot delete PriceList with id=${id}.` });
    })
    .catch(() => {
      res.status(500).send({ message: "Could not delete PriceList with id=" + id });
    });
};

exports.deleteAll = (req, res) => {
  PriceList.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} PriceList records were deleted successfully!` }))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all price lists."
      });
    });
};

// ЛР 12 (7): Получить все товары, входящие в заданный список цен (маппинг на модель Goods)
exports.getGoods = (req, res) => {
  const id = req.params.id;

  db.sequelize
    .query(
      "SELECT g.* FROM goods g INNER JOIN pricelistitems pli ON pli.goods_id = g.id WHERE pli.price_list_id = :id ORDER BY g.name",
      {
        model: Goods,
        mapToModel: true,
        replacements: { id: id },
        type: QueryTypes.SELECT
      }
    )
    .then(result => res.send(result))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting goods for price list."
      });
    });
};
