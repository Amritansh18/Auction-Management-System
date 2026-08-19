const express = require("express");

const {
    createAuction,
    getAuctions,
    getAuction,
    placeBid,
    closeAuction,
    deleteAuction
} = require("../controllers/auctionController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getAuctions);

router.get("/:id", getAuction);

router.post(
    "/",
    authMiddleware,
    createAuction
);

router.post(
    "/:id/bids",
    authMiddleware,
    placeBid
);

router.put(
    "/:id/close",
    authMiddleware,
    closeAuction
);

router.delete(
    "/:id",
    authMiddleware,
    deleteAuction
);

module.exports = router;