var mongoose = require("mongoose");

var SpelareSchema = new mongoose.Schema(
  {
    namn: String,
    nummer: String,
    position: String,
    vikt: String,
    fodelsear: String,
    langd: String,
  },
  {
    collection: "spelare",
  },
);

module.exports = mongoose.model("SpelareModel", SpelareSchema);
