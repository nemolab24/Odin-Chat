// routes/authorRouter.js
const express = require("express");
const { Router } = express;
const controller = require("../controllers/messageController");

const MessageRouter = Router();

MessageRouter.get("/:id", controller.message);
MessageRouter.post("/delete-all", controller.deleteAllMessages);

module.exports = MessageRouter;
