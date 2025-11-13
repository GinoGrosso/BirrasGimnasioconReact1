import React from 'react'
import {useState} from 'react'
export default function Header() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const login = (e) => {
      e.preventDefault();
      setIsLoggedIn(true);
    };
    const logout = () => {
      setIsLoggedIn(false);
    };
    return (
    <div className="quilmes-background">
        <header>
      <div className="brand-container">
        <h1 className="logo-title">🍺💪 BIRRA Y BÍCEPS</h1>
        <p className="slogan">Porque la vida es equilibrio.</p>
      </div>
      <div className="login-container">
        {!isLoggedIn ? (
          <form onSubmit={e => login(e)} id="loginForm" >
          <input type="text" id="username" placeholder="Usuario" required />
          <input
            type="password"
            id="password"
            placeholder="Contraseña"
            required
          />
          <button type="submit" className="btn-quilmes">Ingresar</button>
        </form>
        ) : (
        <div id="userInfo" >
          <span id="userNameDisplay"></span>
          <button onClick={logout}id="logoutBtn" className="btn-quilmes-secondary">Cerrar sesión</button>
        </div>
        )}
      </div>
    </header>
    </div>
  )
}
