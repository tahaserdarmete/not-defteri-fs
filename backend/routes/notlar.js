const express = require("express");
const {
  notOlustur,
  notlarGetir,
  notGetir,
  notSil,
  notGuncelle,
} = require("../controllers/notController");
const authKontrol = require("../middlewares/authKontrol");

const router = express.Router();

router.use(authKontrol);

// Tüm notları getir
router.get("/", notlarGetir);

// ID'ye göre not getir
router.get("/:id", notGetir);

// Yeni not ekle
router.post("/", notOlustur);

// Notu sil
router.delete("/:id", notSil);

// Notu güncelle
router.patch("/:id", notGuncelle);

module.exports = router;
