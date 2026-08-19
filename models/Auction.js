const mongoose = require("mongoose");

const auctionSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

        startingPrice: {
            type: Number,
            required: true,
            min: 0
        },

        currentHighestBid: {
            type: Number,
            default: 0
        },

        endTime: {
            type: Date,
            required: true
        },

        status: {
            type: String,
            enum: ["active", "closed"],
            default: "active"
        },

        seller: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        winner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Auction", auctionSchema);