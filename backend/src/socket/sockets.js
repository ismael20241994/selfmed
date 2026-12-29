import { Server } from 'socket.io';
import { encontrarMaisProximo } from '../utiles/getPoints.js';
import {get_All_User_role,save_data_produt_repo} from '../repositorio/respo.js'
const allowedOrigins = [
  process.env.NGROK_URL,
  process.env.MY_DOMAIN,
  process.env.MY_IP
].filter(Boolean);

let io;

export  const initSocket =  (server) => {
io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    methods: ["GET", "POST"],
    credentials: false
  },
  transports: ['polling', 'websocket'],
  connectionStateRecovery: {
    maxDisconnectionDuration: 2 * 60 * 1000, // 2minutos 
    skipMiddlewares: true
  }
  });

  io.on('connection', (socket) => {
    const userId = socket.handshake.auth.user;
    if(!userId){
      console.log("usuario sem user");
      socket.disconnect();
      return;
    }

    const room = `user:${userId}`;
    socket.join(room);
    
    console.log(`Usuario ${userId} conectado`);
    console.log(`Cliente conectado: ${socket.id}`);
    console.log('recover:', socket.recovered);
    if(socket.recovered){
      console.log('sessao recuperada')
    }else{
      console.log('nova conexao')
    }
    socket.on('disconnect', () => {
      console.log(`Cliente desconectado: ${socket.id}`);
    });
    socket.on('pedido', async (data, remetente)=>{
      const pedido = data.nome;
      const resultado = await get_All_User_role(pedido);
      if(!resultado.success){
       const mensagem = `Não foi possivel satisfazer pedido para ${pedido}`
       const message = {type: 1, mensagem: mensagem}
        io.to(`user:${remetente.id}`).emit('not_found', message);
        return
      };
      const pontos = resultado.data;
      const candidato = [...pontos];
      while(pontos.length > 0){
        const farmacia = await encontrarMaisProximo(candidato, remetente.lat,remetente.lon);
        // Remove do array para não enviar novamente
        if(farmacia.empty) {
          const mensagem  = 'Farmacias indisponiveis, tente novamente mais tarde!'
          const message = {type: 2, mensagem: mensagem}
          io.to(`user:${remetente.id}`).emit('not_found', message);
          return;
        }
        
        const index = candidato.indexOf(farmacia); // procura existencia do nome da farmacia no arraw
        if (index === -1) {
          break;
        }
       candidato.splice(index, 1);
        
        const roleId = farmacia.roleId;
        const farm = farmacia.nome;
        const telefone = farmacia.tefone;
      
        console.log(`Enviando para ${farm} - roleId: ${roleId}`);
        
        // Envia e espera a resposta
        const resposta = await new Promise((resolve) => {
            io.to(`user:${roleId}`).timeout(10000).emit(
              'Produto',
              [data],
              remetente,
              farm,
              telefone,
              (err,response) => {
                if(err) {
                  //const message = 'Não foi possivel satisfazer seu pedido!'
                  //io.to(`user:${remetente}`).emit('not_found', message);
                }
                resolve(response);
              }
            );
        });

        if(resposta[0] == null){ 
          const message = `Nesse momento a farmacia ${farm} não podera satisfazer o seu pedido!`
          //io.to(`user:${remetente}`).emit('not_found', message); logica a ser implementada futuramente se necessario
          console.log(`${farm} não aceitou o pedido. Tentando à próximo farmácia...`)
          continue;
        }
         
        // SUA CONDIÇÃO
        if (resposta[0].status ===true) {
          console.log(`Pedido aceito por ${farm}`);
          break;
        }
        // Se não aceitou, continua para o próximo
         if (resposta[0].status=== false ) {
          console.log(`${farm} respondeu com timeout`);
          break
        }
      }
    });

    socket.on('Farmacia', (data, remetente)=>{
      io.to(`user:${remetente.id}`).emit('feedback',data);
    });

    socket.on('resp_pedido', async (data, remetente, farm)=>{
      io.to(`user:${remetente.id}`).emit('resp_pedido', data, farm);
      const save_data_produt = await save_data_produt_repo(data,remetente);
    });

  });
  return io;
};

export const getIO = () => {
  if (!io) {
    throw new Error('Socket.IO não foi inicializado');
  }
  return io;
};
