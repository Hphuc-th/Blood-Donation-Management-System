// entities/BloodUnit.js
const { EntitySchema } = require("typeorm");

const BloodUnitStatus = {
  AVAILABLE: "available",
  USED: "used",
  EXPIRED: "expired",
};

module.exports = new EntitySchema({
  name: "BloodUnit",
  tableName: "blood_unit",
  columns: {
    unitID: {
      type: "int",
      primary: true,
      generated: true, // AUTO_INCREMENT
    },
    volume: { type: "float", nullable: true },
    status: {
      type: "enum",
      enum: Object.values(BloodUnitStatus),
      default: BloodUnitStatus.AVAILABLE,
    },
    expiryDate: { type: "date", nullable: true },
    blood_type: { type: "varchar", length: 3, nullable: true },
  },

  relations: {
    // event: {
    //   type: "many-to-one",
    //   target: "Event",
    //   joinColumn: { name: "eventID" },
    //   inverseSide: "bloodUnits",
    // },
    donor: {
      type: "many-to-one",
      target: "Donor",
      joinColumn: { name: "donorID" },
      inverseSide: "bloodUnits",
    },
//     collection: {
//       type: "many-to-one",
//       target: "BloodCollectionRequest",
//       joinColumn: { name: "collectionID" },
//       inverseSide: "bloodUnits",
//     },
},
});
