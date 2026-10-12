const mongoose = require("mongoose");

const feePaymentSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "StudentProfile",
      required: true,
    },

    feeStructure: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FeeStructure",
      required: true,
    },

    amountPaid: {
      type: Number,
      required: true,
      min: 0,
    },

    mode: {
      type: String,
      enum: ["cash", "card", "upi", "netbanking"],
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded"],
      default: "pending",
    },

    transactionId: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
    },

    paidAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

feePaymentSchema.index({ student: 1, feeStructure: 1 });

module.exports = mongoose.model("FeePayment", feePaymentSchema);
