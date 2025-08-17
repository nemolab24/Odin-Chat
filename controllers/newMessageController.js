const { messages, idGenerator } = require("../modules/messages");
module.exports = {
  newMessage: (req, res) => res.render("form"),
  createMessage: (req, res) => {
    const { message, user } = req.body;
    messages.push({ text: message, user: user, added: new Date(), messageId: idGenerator() });
    res.redirect("/");
  },
};
