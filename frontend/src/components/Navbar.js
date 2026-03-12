import {Link} from "react-router-dom";
import {useLogout} from "../hooks/useLogout";
import {useAuthContext} from "../hooks/useAuthContext";

export default function Navbar() {
  const {logout} = useLogout();

  const {kullanici} = useAuthContext();

  const handleClick = () => {
    logout();
  };

  return (
    <header>
      <div className="container">
        <Link to="/">
          <h1>AOS Not Defteri</h1>
        </Link>
        <nav>
          {kullanici && (
            <div>
              <span>{kullanici.email}</span> &nbsp;
              <button onClick={handleClick}>Çıkış Yap</button>
            </div>
          )}

          {!kullanici && (
            <div>
              <Link to="/login">Giriş Yap</Link>
              <Link to="/signup">Üye Ol</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
