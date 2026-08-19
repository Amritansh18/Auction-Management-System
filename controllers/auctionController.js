const Auction = require("../models/Auction");
const Bid = require("../models/Bid");
//Auction creation
const createAuction = async (req, res) => {
    try {
        const {
            title,
            description,
            startingPrice,
            endTime
        } = req.body;

        if (
            !title ||
            !description ||
            startingPrice === undefined ||
            !endTime
        ) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const auctionEndTime = new Date(endTime);

        if (auctionEndTime <= new Date()) {
            return res.status(400).json({
                message: "End time must be in the future"
            });
        }

        const auction = await Auction.create({
            title,
            description,
            startingPrice,
            currentHighestBid: startingPrice,
            endTime: auctionEndTime,
            seller: req.user.id
        });

        res.status(201).json({
            message: "Auction created successfully",
            auction
        });
    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

//This will get all the auction
const getAuctions = async (req, res) => {
    try {
        const auctions = await Auction.find()
            .populate("seller", "name email")
            .populate("winner", "name email")
            .sort({ createdAt: -1 });

        res.json({
            count: auctions.length,
            auctions
        });
    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// This will get a single auction
const getAuction = async (req, res) => {
    try {
        const auction = await Auction.findById(req.params.id)
            .populate("seller", "name email")
            .populate("winner", "name email");

        if (!auction) {
            return res.status(404).json({
                message: "Auction not found"
            });
        }

        const bids = await Bid.find({
            auction: auction._id
        })
            .populate("bidder", "name email")
            .sort({ amount: -1 });

        res.json({
            auction,
            bids
        });
    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// placing the bid
const placeBid = async (req, res) => {
    try {
        const { amount } = req.body;

        if (amount === undefined) {
            return res.status(400).json({
                message: "Bid amount is required"
            });
        }

        const auction = await Auction.findById(req.params.id);

        if (!auction) {
            return res.status(404).json({
                message: "Auction not found"
            });
        }
        if (auction.seller.toString() === req.user.id) {
            return res.status(403).json({
                message: "Seller cannot bid on their own auction"
            });
        }

        if (auction.status === "closed") {
            return res.status(400).json({
                message: "Auction is already closed"
            });
        }

        if (new Date() >= auction.endTime) {
            auction.status = "closed";
            await auction.save();

            return res.status(400).json({
                message: "Auction has ended"
            });
        }

        if (amount <= auction.currentHighestBid) {
            return res.status(400).json({
                message: `Bid must be greater than ${auction.currentHighestBid}`
            });
        }

        const bid = await Bid.create({
            amount,
            bidder: req.user.id,
            auction: auction._id
        });

        auction.currentHighestBid = amount;

        await auction.save();

        res.status(201).json({
            message: "Bid placed successfully",
            bid,
            currentHighestBid: auction.currentHighestBid
        });
    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// Closing the auction
const closeAuction = async (req, res) => {
    try {
        const auction = await Auction.findById(req.params.id);

        if (!auction) {
            return res.status(404).json({
                message: "Auction not found"
            });
        }
        if (auction.seller.toString() !== req.user.id) {
            return res.status(403).json({
                message: "Only the seller can close this auction"
            });
        }

        const highestBid = await Bid.findOne({
            auction: auction._id
        })
            .sort({ amount: -1 })
            .populate("bidder", "name email");

        auction.status = "closed";

        if (highestBid) {
            auction.winner = highestBid.bidder._id;
        }

        await auction.save();

        res.json({
            message: "Auction closed successfully",
            winner: highestBid
                ? highestBid.bidder
                : null,
            winningAmount: highestBid
                ? highestBid.amount
                : null
        });
    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// Deleting the auction
const deleteAuction = async (req, res) => {
    try {
        const auction = await Auction.findById(req.params.id);

        if (!auction) {
            return res.status(404).json({
                message: "Auction not found"
            });
        }

        if (auction.seller.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You can only delete your own auctions"
            });
        }

        await Bid.deleteMany({
            auction: auction._id
        });

        await auction.deleteOne();

        res.json({
            message: "Auction deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


module.exports = {
    createAuction,
    getAuctions,
    getAuction,
    placeBid,
    closeAuction,
    deleteAuction
};