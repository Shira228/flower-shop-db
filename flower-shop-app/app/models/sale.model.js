const toSec = (t) => { 
  const [h, m, s = 0] = String(t).split(":").map(Number); 
  return h * 3600 + m * 60 + s; 
}; 
 
module.exports = (sequelize, Sequelize) => { 
  const Sale = sequelize.define("sale", { 
    priceListId: { type: Sequelize.INTEGER, allowNull: false }, 
    customerId: { type: Sequelize.INTEGER }, 
    sellerId: { type: Sequelize.INTEGER, allowNull: false }, 
    cashierId: { type: Sequelize.INTEGER }, 
    issuerId: { type: Sequelize.INTEGER }, 
    saleDate: { type: Sequelize.DATEONLY, allowNull: false }, 
    issueTime: { type: Sequelize.TIME, allowNull: false }, 
    paymentTime: { type: Sequelize.TIME }, 
    receiptTime: { type: Sequelize.TIME }, 
    discount: { type: Sequelize.DECIMAL(5, 2), allowNull: false, 
                defaultValue: 0, validate: { min: 0, max: 100 } } 
  }, { 
    validate: { 
      paymentInTime() { 
        if (this.paymentTime == null) return; 
        const diff = toSec(this.paymentTime) - toSec(this.issueTime); 
        if (diff <= 0 || diff > 30 * 60) 
          throw new Error("Оплата: после выписки и не позднее 30 минут"); 
      }, 
      cashierWithPayment() { 
        if (this.paymentTime != null && this.cashierId == null) 
          throw new Error("Для оплаты нужно указать кассира"); 
      }, 
      issuerWithReceipt() { 
        if (this.receiptTime != null && this.issuerId == null) 
          throw new Error("Для выдачи нужно указать сотрудника выдачи"); 
      }, 
      receiptAfterPayment() { 
        if (this.receiptTime == null) return; 
        if (this.paymentTime == null || toSec(this.receiptTime) <= toSec(this.paymentTime)) 
          throw new Error("Товар выдаётся только после оплаты"); 
      } 
    } 
  }); 
  return Sale; 
}; 