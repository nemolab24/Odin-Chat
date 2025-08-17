const messages = [];
const idGenerator = (() => {
  let id = messages.length;
  return () => id++;
})();
module.exports = { messages, idGenerator };
