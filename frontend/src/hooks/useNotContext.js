import {useContext} from "react";
import {NotContext} from "../contexts/NotContext";

export const useNotContext = () => {
  const context = useContext(NotContext);

  if (!context) {
    throw new Error("context yüklenmedi");
  }

  return context;
};
