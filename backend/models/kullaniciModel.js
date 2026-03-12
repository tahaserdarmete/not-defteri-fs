const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const validator = require("validator");

const Sema = mongoose.Schema;

const kullaniciSema = new Sema({
  email: {
    type: String,
    required: true,
    unique: true,
  },

  parola: {
    type: String,
    required: true,
  },
});

kullaniciSema.statics.signup = async function (email, parola) {
  if (!email || !parola) {
    throw Error("Alanlar boş bırakılamaz");
  }

  if (!validator.isEmail(email)) {
    throw Error("Email kurallarına uygun değil");
  }

  if (!validator.isStrongPassword(parola)) {
    throw Error("Parola yeterince güçlü değil");
  }

  const kontrolKullanici = await this.findOne({email});

  if (kontrolKullanici) {
    throw Error("Email kullanılıyor");
  }

  const salt = await bcrypt.genSalt(10);

  const sifrelenmisParola = await bcrypt.hash(parola, salt);

  const kullanici = await this.create({email, parola: sifrelenmisParola});

  return kullanici;
};

kullaniciSema.statics.login = async function (email, parola) {
  if (!email || !parola) {
    throw Error("Alanlar boş bırakılamaz");
  }

  const kullanici = await this.findOne({email});

  if (!kullanici) {
    throw Error("Giriş bilgilerini kontrol ediniz");
  }

  const parolaKontrol = await bcrypt.compare(parola, kullanici.parola);

  if (!parolaKontrol) {
    throw Error("Giriş bilgilerini kontrol ediniz");
  }

  return kullanici;
};

module.exports = mongoose.model("Kullanici", kullaniciSema);
