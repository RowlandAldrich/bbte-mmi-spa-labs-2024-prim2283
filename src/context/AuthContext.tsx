import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { jwtDecode } from 'jwt-decode';
import { User } from '../interface/User';
import { AuthContextType } from '../interface/AuthContextType';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // allapot kezelok
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    // Megprobaljuk betolteni a localStorage-bol az elmentett JWT token-t.

    if (savedToken) {
      // console.log(jwtDecode<User>(savedToken));
      setAuthToken(savedToken); // Az authToken allapot frissitese a betoltott token-nel.
      setUser(jwtDecode<User>(savedToken)); // Az aktualis felhasznalo allapot frissitese a dekodolt token alapjan.
    }
  }, []);
  // Ez a hatas egyszer fut le, amikor a komponens eloszor renderelodik.

  const login = (token: string) => {
    localStorage.setItem('token', token); // A JWT token mentese a localStorage-ba.
    setAuthToken(token); // Az authToken allapot frissitese a megadott token-nel.
    setUser(jwtDecode<User>(token)); // Az aktualis felhasznalo allapot frissitese a dekodolt token alapjan.
  };

  const logout = () => {
    localStorage.removeItem('token'); // A JWT token torlese a localStorage-bol.
    setAuthToken(null); // Az authToken allapot nullara allitasa.
    setUser(null); // Az aktualis felhasznalo allapot nullara allitasa.
  };

  const isAuthenticated = !!authToken;

  const value = useMemo(
    () => ({
      user,
      token: authToken,
      login,
      logout,
      isAuthenticated,
    }),
    [user, authToken, isAuthenticated],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
  // A context ertekek elerhetove tetele a gyermek komponensek szamara.
}

export const useAuth = () => {
  const context = useContext(AuthContext); // az AuthContext hasznalata a gyermek komponensekben.

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
