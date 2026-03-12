import {useEffect, useState} from "react";
import NotDetay from "../components/NotDetay";
import NotForm from "../components/NotForm";
import {useNotContext} from "../hooks/useNotContext";
import {useAuthContext} from "../hooks/useAuthContext";

export default function Home() {
  const {notlar, dispatch} = useNotContext();
  const {kullanici} = useAuthContext();

  useEffect(() => {
    const fetchNotlar = async () => {
      const response = await fetch("/api/notlar", {
        headers: {
          Authorization: `Bearer ${kullanici.token}`,
        },
      });

      const json = await response.json();

      if (response.ok) {
        dispatch({type: "NOT_DOLDUR", payload: json});
      }
    };

    if (kullanici) {
      fetchNotlar();
    }
  }, [dispatch, kullanici]);

  return (
    <div className="home">
      <div className="not-form">
        <NotForm />
      </div>
      <div className="notlar">
        {notlar && notlar.map((not) => <NotDetay key={not._id} not={not} />)}
      </div>
    </div>
  );
}
