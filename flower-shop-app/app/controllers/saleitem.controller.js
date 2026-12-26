const db = require("../models");
const SaleItem = db.saleItem;

exports.create = (req, res) => {
  if (!req.body.saleId || !req.body.goodsId || req.body.qty == null) {
    res.status(400).send({
      message: "Fields 'saleId', 'goodsId' and 'qty' are required!"
    });
    return;
  }

  const item = {
    saleId: req.body.saleId,
    goodsId: req.body.goodsId,
    qty: req.body.qty
  };

  SaleItem.create(item)
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating SaleItem."
      });
    });
};

exports.findAll = (req, res) => {
  const where = {};
  if (req.query.saleId) where.saleId = req.query.saleId;
  if (req.query.goodsId) where.goodsId = req.query.goodsId;

  SaleItem.findAll({ where })
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving sale items."
      });
    });
};

exports.findOne = (req, res) => {
  const { saleId, goodsId } = req.params;

  SaleItem.findOne({ where: { saleId, goodsId } })
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({
        message: `Cannot find SaleItem with saleId=${saleId}, goodsId=${goodsId}.`
      });
    })
    .catch(() => {
      res.status(500).send({ message: "Error retrieving SaleItem." });
    });
};

exports.update = (req, res) => {
  const { saleId, goodsId } = req.params;

  SaleItem.update(req.body, { where: { saleId, goodsId } })
    .then(num => {
      if (num == 1) res.send({ message: "SaleItem was updated successfully." });
      else res.send({ message: "Cannot update SaleItem." });
    })
    .catch(() => {
      res.status(500).send({ message: "Error updating SaleItem." });
    });
};

exports.delete = (req, res) => {
  const { saleId, goodsId } = req.params;

  SaleItem.destroy({ where: { saleId, goodsId } })
    .then(num => {
      if (num == 1) res.send({ message: "SaleItem was deleted successfully!" });
      else res.send({ message: "Cannot delete SaleItem." });
    })
    .catch(() => {
      res.status(500).send({ message: "Could not delete SaleItem." });
    });
};

exports.deleteAll = (req, res) => {
  SaleItem.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} SaleItem records were deleted successfully!` }))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all sale items."
      });
    });
};
