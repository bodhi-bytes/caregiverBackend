const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const asyncHandler = require("express-async-handler");
const User = require("../models/User");

// @desc Register a new user
// @route POST /api/auth/register
// @access Public
const registerUser = asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        res.status(400);
        throw new Error("Please add all fields");
    }

    // Check if user exists
    const userExists = await User.findOne({ email });

    if (userExists) {
        res.status(400);
        throw new Error("User already exists");
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
        name,
        email,
        passwordHash: hashedPassword,
    });

    if (user) {
        res.status(201).json({
            _id: user.id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id),
        });
    } else {
        res.status(400);
        throw new Error("Invalid user data");
    }
});

// @desc Login a user
// @route POST /api/auth/login
// @access Public
const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        res.status(400);
        throw new Error("Please provide both email and password");
    }

    try {
        // Check for user email
        const user = await User.findOne({ email }).select('+passwordHash');

        console.log('Attempting login for email:', email);
        console.log('Provided password:', password);
        console.log('Found user:', user ? user.email : 'No user found');
        console.log('Stored hashed password:', user ? user.passwordHash : 'N/A');

        if (user && (await bcrypt.compare(password, user.passwordHash))) {
            console.log('Password comparison successful.');
            res.json({
                _id: user.id,
                name: user.name,
                email: user.email,
                token: generateToken(user._id),
            });
        } else {
            console.log('Password comparison failed or user not found.');
            res.status(400);
            throw new Error("Invalid credentials");
        }
    } catch (error) {
        console.error('Error during login:', error);
        res.status(500);
        throw new Error("Server error during login");
    }
});

// Generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: "30d",
    });
};


const getCaregiver = asyncHandler(async (req, res) => {
    const caregiver = await User.findById(req.user.id);

    if (!caregiver) {
        res.status(401);
        throw new Error("Caregiver not found");
    }

    res.status(200).json(caregiver);
});

module.exports = {
    registerUser,
    loginUser,
    getCaregiver,
};
