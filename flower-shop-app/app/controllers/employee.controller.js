const db = require("../models");
const Employee = db.employee;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  if (!req.body.fullName || !req.body.position) {
    res.status(400).send({
      message: "Fields 'fullName' and 'position' are required!"
    });
    return;
  }

  const employee = {
    fullName: req.body.fullName,
    position: req.body.position,
    phone: req.body.phone
  };

  Employee.create(employee)
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the Employee."
      });
    });
};

exports.findAll = (req, res) => {
  const fullName = req.query.fullName;
  const condition = fullName ? { fullName: { [Op.iLike]: `%${fullName}%` } } : null;

  Employee.findAll({ where: condition })
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving employees."
      });
    });
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  Employee.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Employee with id=${id}.` });
    })
    .catch(() => {
      res.status(500).send({ message: "Error retrieving Employee with id=" + id });
    });
};

exports.update = (req, res) => {
  const id = req.params.id;

  Employee.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Employee was updated successfully." });
      else res.send({ message: `Cannot update Employee with id=${id}.` });
    })
    .catch(() => {
      res.status(500).send({ message: "Error updating Employee with id=" + id });
    });
};

exports.delete = (req, res) => {
  const id = req.params.id;

  Employee.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Employee was deleted successfully!" });
      else res.send({ message: `Cannot delete Employee with id=${id}.` });
    })
    .catch(() => {
      res.status(500).send({ message: "Could not delete Employee with id=" + id });
    });
};

exports.deleteAll = (req, res) => {
  Employee.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} employees were deleted successfully!` }))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all employees."
      });
    });
};
