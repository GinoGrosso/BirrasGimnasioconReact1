import { createContext, useState, useContext } from "react";

const AuthContext = createContext(); // primero declarás

export default AuthContext; // después lo exportás por default

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const login = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  const logout = () => {
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// hook personalizado
export const useAuth = () => {
  return useContext(AuthContext);
};
