import {criarSocket} from '../services/sockets.js';
import { useState } from 'react';

export function socket_control (socketUser){
    const [estado, setEstado] = useState(null)
    const socket = criarSocket(socketUser);
   async function handleSocketProdut(arg, remetente, farm,telefone, callback){
        try{
            const farm_date = {nome: farm, cell: telefone};

            const dados = {produt: arg[0].nome, user: socketUser};

            const response = await fetch(`${import.meta.env.VITE_API_URL}/get_produt_inBig_role`,{
                method: "POST",
                headers: {"Content-Type":"application/json"},
                body: JSON.stringify(dados)
            });

          const data =  await response.json();

          const dado = data.data;

          setEstado(true);

          if(response.status!== 200) return console.log(response.status);
          setTimeout(()=>{socket.emit('resp_pedido', dado, remetente,farm_date)},3000);
          callback({status:true});

        }catch(err){
            callback({status:false});
        }
    }
    socket.on('Produto', handleSocketProdut);

    return estado;

}