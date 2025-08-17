const { messages } = require("../modules/messages");
module.exports = {
  message: (req, res) => {
    const messageId = Number.parseInt(req.params.id, 10);
    const message = messages.find((m) => m.messageId === messageId);

    // if (!message) return res.status(404).render("404", { what: "Message" });
    res.render("message", { message });
  },
  deleteAllMessages: (req, res) => {
    messages.length = 0;
    res.redirect("/");
  },
};
