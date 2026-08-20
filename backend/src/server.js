const fs = require("fs");
const path = require("path");
const app = require("./app");
const env = require("./config/env");
const store = require("./services/store");

async function start() {
  fs.mkdirSync(path.resolve(__dirname, "../uploads"), { recursive: true });
  await store.ensureSeed();

  setInterval(() => {
    store.applySlaEscalations();
  }, 60 * 1000);

  app.listen(env.port, () => {
    console.log(`JanSetu backend running on port ${env.port}`);
  });
}

start();
