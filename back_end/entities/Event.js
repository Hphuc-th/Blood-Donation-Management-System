// entities/Event.js
const { EntitySchema } = require("typeorm");

const EventStatus = {
  UPCOMING: "upcoming",
  ONGOING: "ongoing",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
};

module.exports = new EntitySchema({
  name: "Event",
  tableName: "event",
  columns: {
    eventID: {
      type: "int",
      primary: true,
      generated: true,
    },
    location: { type: "varchar", length: 255, nullable: true },
    startDate: { type: "date", nullable: false },
    endDate: { type: "date", nullable: false },
    date: { type: "date", nullable: true },
    requiredStaff: { type: "int", nullable: true },
    expectedVolume: { type: "int", nullable: true },
    status: {
      type: "enum",
      enum: Object.values(EventStatus),
      default: EventStatus.UPCOMING,
    },
    expectedDonors: { type: "int", default: 0 },
  },

  relations: {
    organization: {
      type: "many-to-one",
      target: "Organization",
      joinColumn: { name: "orgID" },
      inverseSide: "events",
    },
    bloodUnits: {
      type: "one-to-many",
      target: "BloodUnit",
      inverseSide: "event",
    },
    // donorEvents: {
    //   type: "one-to-many",
    //   target: "DonorEvent",
    //   inverseSide: "event",
    // },
  },
});
