var express = require("express");
var router = express.Router();

var mongoose = require("mongoose");
var SpelareModel = require("../models/SpelareModel.js");

//req och res här är request- respektive response-objekten
router.get("/", function (req, res, next) {
  //find är Mongoose funktion.
  SpelareModel.find().then(function (spelare) {
    //Om det inte uppstår fel så skicka spelare i jsonformat
    res.json(spelare);
  });
});

router.post("/", function (req, res, next) {
  //req.body är innehållet i requestobjektet, dvs en json med en spelare
  SpelareModel.create(req.body).then(function (post) {
    res.json(post); //Här skickar vi tillbaka datan vi skickar in i databasen, om skrivningen gick bra
  });
});

router.delete("/:id", function (req, res, next) {
  SpelareModel.findByIdAndDelete(req.params.id, req.body).then(function (post) {
    res.json(post);
  });
});

router.put("/:id", function (req, res, next) {
  SpelareModel.findByIdAndUpdate(req.params.id, req.body, { new: true }).then(
    function (update) {
      res.json(update);
    },
  );
});

module.exports = router;
