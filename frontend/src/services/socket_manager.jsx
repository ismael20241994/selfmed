import { useAuth } from "../pages/hooks/AuthContext";
import { useEffect} from "react";
import { criarSocket } from "./sockets";

export function SocketManager() {

  const {user,loading} = useAuth();
  
  useEffect(() => {

    if(loading) return;

    if (!user?.id) return;

    const socket = criarSocket(user.id);
   socket.connect();

    return () => {
      socket.disconnect();                                                                                                               
    };
  }, [[loading, user?.id]]);

  return null;
}

