// routes/authorRouter.js
const express = require("express");
const { Router } = express;
const controller = require("../controllers/newMessageController");

const newMessageRouter = Router();

newMessageRouter.get("/", controller.newMessage);
newMessageRouter.post("/", controller.createMessage);

module.exports = newMessageRouter;
