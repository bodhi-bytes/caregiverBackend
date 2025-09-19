const asyncHandler = require("express-async-handler");
const Appointment = require("../models/Appointment");

// @desc Get appointments
// @route GET /api/appointments
// @access Private
const getAppointments = asyncHandler(async (req, res) => {
    const appointments = await Appointment.find({ caregiverId: req.user.id });
    res.status(200).json(appointments);
});

// @desc Update appointment status
// @route PUT /api/appointments/:id/status
// @access Private
const updateAppointmentStatus = asyncHandler(async (req, res) => {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
        res.status(404);
        throw new Error("Appointment not found");
    }

    // Check for user
    if (appointment.caregiverId.toString() !== req.user.id) {
        res.status(401);
        throw new Error("User not authorized");
    }

    appointment.status = req.body.status;

    const updatedAppointment = await appointment.save();

    res.status(200).json(updatedAppointment);
});

module.exports = {
    getAppointments,
    updateAppointmentStatus,
};
