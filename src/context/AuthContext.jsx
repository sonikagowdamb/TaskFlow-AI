import { createContext } from "react";

export const AuthContext = createContext();

function AuthProvider({ children }) {
  const user = {
    name: "Sonika",
  };

  return (
    <AuthContext.Provider value={{ user }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;