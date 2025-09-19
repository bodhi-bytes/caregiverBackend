const mongoose = require("mongoose");

const clientSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Please add a name"],
        },
        address: {
            type: String,
        },
        avatarUrl: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Client", clientSchema);
