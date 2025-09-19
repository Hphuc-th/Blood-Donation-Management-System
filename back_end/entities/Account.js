// entities/Account.js
const { EntitySchema } = require("typeorm");

const AccountStatus = { ACTIVE: "active", INACTIVE: "inactive" };
// Nếu bạn muốn enum thật ở DB thì đổi DDL; còn hiện DDL là varchar(50) → để varchar cho khớp
const AccountRole = {
  ADMIN: "admin",
  STAFF: "staff",
  HOSPITAL: "hospital",
  DONOR: "donor",
  BLOOD_BANK: "bloodbank",
};

module.exports = new EntitySchema({
  name: "Account",
  tableName: "account",
  columns: {
    // KHỚP DB: dùng CHAR/VARCHAR + length
    accountID: { type: "char", length: 6, primary: true }, // "varchar" 6 cũng OK
    userName: { type: "varchar", length: 100, nullable: false },
    passWord: { type: "varchar", length: 100, nullable: false },
    email: { type: "varchar", length: 100, nullable: true },

    // DB đang là varchar(50) → để varchar(50) cho khớp
    role: { type: "varchar", length: 50, nullable: true },

    status: {
      type: "enum",
      enum: Object.values(AccountStatus),
      default: AccountStatus.ACTIVE,
    },
  },

  // Account là *inverse side* cho các OneToOne → TUYỆT ĐỐI KHÔNG đặt joinColumn ở đây
  relations: {
    donor: { type: "one-to-one", target: "Donor", inverseSide: "account" },
    hospital: {
      type: "one-to-one",
      target: "Hospital",
      inverseSide: "account",
    },
    organization: {
      type: "one-to-one",
      target: "Organization",
      inverseSide: "account",
    },
    bloodBank: {
      type: "one-to-one",
      target: "BloodBank",
      inverseSide: "account",
    },
    staff: { type: "one-to-one", target: "Staff", inverseSide: "account" }, // nếu có Staff
  },
});
