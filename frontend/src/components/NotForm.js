import {useState} from "react";
import {useNotContext} from "../hooks/useNotContext";
import {useAuthContext} from "../hooks/useAuthContext";

export default function NotForm() {
  const [baslik, setBaslik] = useState("");
  const [aciklama, setAciklama] = useState("");
  const [hata, setHata] = useState(null);
  const {dispatch} = useNotContext();
  const [bosAlanlar, setBosAlanlar] = useState([]);
  const {kullanici} = useAuthContext();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!kullanici) {
      setHata("Lütfen giriş yapınız");
      return;
    }

    const not = {baslik, aciklama};

    const response = await fetch("/api/notlar", {
      method: "POST",
      body: JSON.stringify(not),
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${kullanici.token}`,
      },
    });

    const json = await response.json();

    if (!response.ok) {
      setHata(json.hata);
      setBosAlanlar(json.bosAlanlar || []);
    }

    if (response.ok) {
      setHata(null);
      setBaslik("");
      setAciklama("");
      setBosAlanlar([]);
      dispatch({type: "NOT_OLUSTUR", payload: json});
    }
  };

  return (
    <form className="create" onSubmit={handleSubmit}>
      <h3>Yeni Not Ekle</h3>
      <div className="create-group">
        <div>
          <label>Not Başlığı</label>
          <input
            className={bosAlanlar?.includes("baslik") ? "error" : ""}
            type="text"
            onChange={(e) => setBaslik(e.target.value)}
            value={baslik}
          />
        </div>

        <div>
          <label>Açıklama</label>
          <input
            type="text"
            onChange={(e) => setAciklama(e.target.value)}
            value={aciklama}
          />
        </div>
      </div>

      <button type="submit">Ekle</button>
      {hata && <div className="error">{hata}</div>}
    </form>
  );
}
