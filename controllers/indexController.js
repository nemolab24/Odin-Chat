const { messages } = require("../modules/messages");
module.exports = {
  home: (req, res) => res.render("index", { messages: messages }),
};
