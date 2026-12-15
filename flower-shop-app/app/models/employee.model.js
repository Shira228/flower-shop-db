module.exports = (sequelize, Sequelize) => { 
  const Employee = sequelize.define("employee", { 
    fullName: { type: Sequelize.STRING(50), allowNull: false }, 
    position: { 
      type: Sequelize.STRING(50), 
      allowNull: false, 
      validate: { isIn: [["Флорист", "Кассир", "Сотрудник выдачи"]] } 
    }, 
    phone: { type: Sequelize.STRING(40) } 
  }); 
  return Employee; 
}; 