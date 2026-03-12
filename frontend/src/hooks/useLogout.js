import {useAuthContext} from "./useAuthContext";
import {useNotContext} from "./useNotContext";

export const useLogout = () => {
  const {dispatch} = useAuthContext();
  const {dispatch: notDispatch} = useNotContext();

  const logout = () => {
    localStorage.removeItem("user");
    notDispatch({type: "NOT_DOLDUR", payload: []});
    dispatch({type: "LOGOUT"});
  };

  return {logout};
};
