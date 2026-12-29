import { Navigate, Outlet } from "react-router-dom";
import {useAuth} from "./AuthContext";
import { useState } from "react";

export default function PrivateRoute() {
  const {user,state,loading,isAuthenticated} = useAuth();
  const [msg, setMsg] = useState('');
  const [msg1, setMsg1] = useState('');

   
  if(!user) {
    setTimeout(()=>{
      setMsg('Acesso recusado, Faça Login! ');

    },4000)
    return<>
      <h1>Verificando acesso...</h1>
      <p>{msg}</p>
    </> 
  }

 const role = user.role; // para renderizar sub condições.

  switch(user.role){
    case 'user':
      return isAuthenticated 
        ? <Outlet />
        : <Navigate to="/" replace />;
    break;
    case 'farm':
      return isAuthenticated 
      ? <Outlet />
      : <Navigate to="/farmacia" replace />;
    break;
  }
      
}
    
   
  
    
      
  

 



