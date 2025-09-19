// entities/Request.js
const { EntitySchema } = require("typeorm");

const RequestStatus = {
  PENDING: "pending",
  APPROVED: "approved",
  PROCESSING: "processing",
  COMPLETED: "completed",
  REJECTED: "rejected",
};

const PriorityLevel = {
  CRITICAL: "critical",
  HIGH: "high",
  MEDIUM: "medium",
  LOW: "low",
};

module.exports = new EntitySchema({
  name: "Request",
  tableName: "request",
  columns: {
    requestID: {
      type: "int",
      primary: true,
      generated: true, // AUTO_INCREMENT
    },
    componentType: { type: "varchar", length: 50, nullable: true },
    bloodType: { type: "varchar", length: 5, nullable: true },
    rhFactor: { type: "varchar", length: 5, nullable: true },
    volume: { type: "float", nullable: true },
    status: {
      type: "enum",
      enum: Object.values(RequestStatus),
      default: RequestStatus.PENDING,
    },
    requestDate: { type: "date", nullable: true },
    priorityLevel: {
      type: "enum",
      enum: Object.values(PriorityLevel),
      nullable: true,
    },
  },

  relations: {
    hospital: {
      type: "many-to-one",
      target: "Hospital",
      joinColumn: { name: "hospitalID" },
      inverseSide: "requests",
    },
    // fulfillments: {
    //   type: "one-to-many",
    //   target: "RequestFulfillment",
    //   inverseSide: "request",
    // },
  },
});
