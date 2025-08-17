// routes/authorRouter.js
const express = require("express");
const { Router } = express;
const controller = require("../controllers/indexController");

const indexRouter = Router();

indexRouter.get("/", controller.home);

module.exports = indexRouter;
