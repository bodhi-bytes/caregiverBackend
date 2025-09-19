const mongoose = require("mongoose");

const appointmentSchema = mongoose.Schema(
    {
        caregiverId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
        clientId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Client",
        },
        date: {
            type: Date,
        },
        time: {
            type: String,
        },
        status: {
            type: String,
            enum: ["pending", "active", "completed", "missed"],
        },
        tasks: [
            {
                description: String,
                completed: Boolean,
            },
        ],
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Appointment", appointmentSchema);
