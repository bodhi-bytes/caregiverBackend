const asyncHandler = require("express-async-handler");
const Client = require("../models/Client");

// @desc Get clients
// @route GET /api/clients
// @access Private
const getClients = asyncHandler(async (req, res) => {
    const clients = await Client.find();
    res.status(200).json(clients);
});

module.exports = {
    getClients,
};
