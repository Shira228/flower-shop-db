const db = require("../models");
const Sale = db.sale;
const SaleItem = db.saleItem;
const { QueryTypes } = require("sequelize");

exports.create = (req, res) => {
  if (!req.body.priceListId || !req.body.sellerId || !req.body.saleDate || !req.body.issueTime) {
    res.status(400).send({
      message: "Fields 'priceListId', 'sellerId', 'saleDate' and 'issueTime' are required!"
    });
    return;
  }

  const sale = {
    priceListId: req.body.priceListId,
    customerId: req.body.customerId ?? null,
    sellerId: req.body.sellerId,
    cashierId: req.body.cashierId ?? null,
    issuerId: req.body.issuerId ?? null,
    saleDate: req.body.saleDate,
    issueTime: req.body.issueTime,
    paymentTime: req.body.paymentTime ?? null,
    receiptTime: req.body.receiptTime ?? null,
    discount: req.body.discount ?? 0
  };

  Sale.create(sale)
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the Sale."
      });
    });
};

exports.findAll = (req, res) => {
  const where = {};
  if (req.query.saleDate) where.saleDate = req.query.saleDate;
  if (req.query.customerId) where.customerId = req.query.customerId;

  Sale.findAll({ where })
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving sales."
      });
    });
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  Sale.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Sale with id=${id}.` });
    })
    .catch(() => {
      res.status(500).send({ message: "Error retrieving Sale with id=" + id });
    });
};

exports.update = (req, res) => {
  const id = req.params.id;

  Sale.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Sale was updated successfully." });
      else res.send({ message: `Cannot update Sale with id=${id}.` });
    })
    .catch(() => {
      res.status(500).send({ message: "Error updating Sale with id=" + id });
    });
};

exports.delete = (req, res) => {
  const id = req.params.id;

  Sale.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Sale was deleted successfully!" });
      else res.send({ message: `Cannot delete Sale with id=${id}.` });
    })
    .catch(() => {
      res.status(500).send({ message: "Could not delete Sale with id=" + id });
    });
};

exports.deleteAll = (req, res) => {
  Sale.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} sales were deleted successfully!` }))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all sales."
      });
    });
};

// ЛР 12 (5): Получить все продажи заданного покупателя (маппинг на модель Sale)
exports.getByCustomer = (req, res) => {
  const customerId = req.params.customerId;

  db.sequelize
    .query(
      "SELECT s.* FROM sales s WHERE s.customer_id = :customerId ORDER BY s.sale_date DESC, s.issue_time DESC",
      {
        model: Sale,
        mapToModel: true,
        replacements: { customerId: customerId },
        type: QueryTypes.SELECT
      }
    )
    .then(result => res.send(result))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting sales by customer."
      });
    });
};

// ЛР 12 (6): Получить товарные позиции заданной продажи (маппинг на модель SaleItem)
exports.getItems = (req, res) => {
  const id = req.params.id;

  db.sequelize
    .query(
      "SELECT si.* FROM saleitems si WHERE si.sale_id = :id ORDER BY si.goods_id",
      {
        model: SaleItem,
        mapToModel: true,
        replacements: { id: id },
        type: QueryTypes.SELECT
      }
    )
    .then(result => res.send(result))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting sale items."
      });
    });
};
