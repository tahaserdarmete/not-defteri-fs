import {useState} from "react";
import {useAuthContext} from "./useAuthContext";

export const useSignup = () => {
  const [hata, setHata] = useState(null);
  const [yukleniyor, setYukleniyor] = useState(false);

  const {dispatch} = useAuthContext();

  const signup = async (email, parola) => {
    setYukleniyor(true);
    setHata(null);

    const response = await fetch("/api/kullanici/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({email, parola}),
    });

    const json = await response.json();

    if (!response.ok) {
      setYukleniyor(false);
      setHata(json.hata);
    }

    if (response.ok) {
      // localstorage a kaydet
      localStorage.setItem("user", JSON.stringify(json));

      // auth context i güncelle
      dispatch({type: "LOGIN", payload: json});

      setYukleniyor(false);
    }
  };

  return {signup, yukleniyor, hata};
};
