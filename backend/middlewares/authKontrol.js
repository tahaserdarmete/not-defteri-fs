const jwt = require("jsonwebtoken");
const Kullanici = require("../models/kullaniciModel");

const authKontrol = async (req, res, next) => {
  const {authorization} = req.headers;

  if (!authorization) {
    return res.status(401).json({hata: "Token gerekli"});
  }

  const token = authorization.split(" ")[1];

  try {
    const {_id} = jwt.verify(token, process.env.JWT_SECRET);
    req.kullanici = await Kullanici.findById(_id).select("_id");

    if (!req.kullanici) {
      return res.status(401).json({hata: "Kullanıcı bulunamadı"});
    }

    next();
  } catch (error) {
    return res.status(401).json({hata: "Yetkisiz istek"});
  }
};

module.exports = authKontrol;
