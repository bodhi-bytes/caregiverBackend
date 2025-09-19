const asyncHandler = require("express-async-handler");
const Conversation = require("../models/Conversation");

// @desc Get conversations
// @route GET /api/conversations
// @access Private
const getConversations = asyncHandler(async (req, res) => {
    const conversations = await Conversation.find({ participants: req.user.id });
    res.status(200).json(conversations);
});

// @desc Start a new conversation
// @route POST /api/conversations/start
// @access Private
const startConversation = asyncHandler(async (req, res) => {
    const { recipientId } = req.body;
    const conversation = await Conversation.findOneAndUpdate(
        {
            participants: { $all: [req.user.id, recipientId] },
        },
        {
            $setOnInsert: {
                participants: [req.user.id, recipientId],
            },
        },
        {
            new: true,
            upsert: true,
        }
    );
    res.status(200).json(conversation);
});

// @desc Get messages for a conversation
// @route GET /api/conversations/:id/messages
// @access Private
const getMessages = asyncHandler(async (req, res) => {
    const conversation = await Conversation.findById(req.params.id);
    if (!conversation) {
        res.status(404);
        throw new Error("Conversation not found");
    }
    res.status(200).json(conversation.messages);
});

module.exports = {
    getConversations,
    startConversation,
    getMessages,
};
