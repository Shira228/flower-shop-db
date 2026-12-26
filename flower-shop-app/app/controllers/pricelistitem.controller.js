const db = require("../models");
const PriceListItem = db.priceListItem;

exports.create = (req, res) => {
  if (!req.body.priceListId || !req.body.goodsId || req.body.price == null) {
    res.status(400).send({
      message: "Fields 'priceListId', 'goodsId' and 'price' are required!"
    });
    return;
  }

  const item = {
    priceListId: req.body.priceListId,
    goodsId: req.body.goodsId,
    price: req.body.price
  };

  PriceListItem.create(item)
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating PriceListItem."
      });
    });
};

exports.findAll = (req, res) => {
  const where = {};
  if (req.query.priceListId) where.priceListId = req.query.priceListId;
  if (req.query.goodsId) where.goodsId = req.query.goodsId;

  PriceListItem.findAll({ where })
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving price list items."
      });
    });
};

exports.findOne = (req, res) => {
  const { priceListId, goodsId } = req.params;

  PriceListItem.findOne({ where: { priceListId, goodsId } })
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({
        message: `Cannot find PriceListItem with priceListId=${priceListId}, goodsId=${goodsId}.`
      });
    })
    .catch(() => {
      res.status(500).send({ message: "Error retrieving PriceListItem." });
    });
};

exports.update = (req, res) => {
  const { priceListId, goodsId } = req.params;

  PriceListItem.update(req.body, { where: { priceListId, goodsId } })
    .then(num => {
      if (num == 1) res.send({ message: "PriceListItem was updated successfully." });
      else res.send({ message: "Cannot update PriceListItem." });
    })
    .catch(() => {
      res.status(500).send({ message: "Error updating PriceListItem." });
    });
};

exports.delete = (req, res) => {
  const { priceListId, goodsId } = req.params;

  PriceListItem.destroy({ where: { priceListId, goodsId } })
    .then(num => {
      if (num == 1) res.send({ message: "PriceListItem was deleted successfully!" });
      else res.send({ message: "Cannot delete PriceListItem." });
    })
    .catch(() => {
      res.status(500).send({ message: "Could not delete PriceListItem." });
    });
};

exports.deleteAll = (req, res) => {
  PriceListItem.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} PriceListItem records were deleted successfully!` }))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all price list items."
      });
    });
};
