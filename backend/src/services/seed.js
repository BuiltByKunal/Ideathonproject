const store = require("./store");

store
  .ensureSeed()
  .then(() => {
    console.log("Seed complete.");
  })
  .catch((err) => {
    console.error("Seed failed", err);
    process.exit(1);
  });
