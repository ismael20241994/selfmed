import { createContext, useContext, useEffect, useState,useReducer } from "react";
export const AuthContext = createContext();

export function AuthProvider({children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
 
  async function checkAuth() {
    try {
      // ate aqui o token é enviando directamente pelo navegador;
      const response = await fetch(`${import.meta.env.VITE_API_URL}/auth`, 
        {
          credentials: "include"
        }
      );
      
      const resposta = await response.json();
      console.log(resposta)
      if(!response.ok){
        setUser(null);
        return;
      }

      setUser(resposta);

    } catch (err) {
      setUser(null);
    } finally {
      setLoading(false);
    }   
  }

  // useEffect executa qundo aplicação incia;
  useEffect(() => {
   checkAuth();
  },[]);

  function logar(dadosUsuario) {
    console.log(dadosUsuario)
    setUser(dadosUsuario);
    setLoading(false);
  }

  function logout() {
    setUser(null);
  }
  
  return (
    <AuthContext
      value={{
        user,
        logout,
        loading,
        logar,
        isAuthenticated: !!user
      }}>
      {children}
    </AuthContext>
  );
}



export function useAuth() {
  return useContext(AuthContext);
}
