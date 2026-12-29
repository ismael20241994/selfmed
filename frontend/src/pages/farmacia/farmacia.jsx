import { criarSocket } from "../../services/sockets.js";
import styles from "./Farmacia.module.css";
import { FaPhone,FaUserCircle } from "react-icons/fa";
import { useState,useEffect,useRef,useReducer, useContext } from "react";
import { createRoot } from 'react-dom/client';
import { soundManager } from "../../services/soudManager.js";
import { speak } from "../../services/speechSynthesis.js";
import Modal from "../components/modal3/modal.jsx";
import Overlay from "../components/overlay";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/AuthContext.jsx";
import { cache } from "react";
import {socket_control} from '../../utiles/socket_control.js';

async function fetchDataProdut(usuario){
  try{
    const response = await fetch(`${import.meta.env.VITE_API_URL}/pedidos_farm`,{
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify(usuario)
    });

    const data =  await response.json();
    if(response.status !== 200){return} 
    return data.data;
  }catch(err){
    
  }
  
}

const getDataProdut = cache( async (usuario)=>{
  return fetchDataProdut(usuario);
});

function Farmacia (){
 
  const navigate = useNavigate();
  const [openCall, setOpenCall] = useState(false);
  const [call, setCall] = useState(false);
  const [info, setInfo] = useState([]);
  const [iden_show, setIden_show] = useState(false);
  const [abilit, setabilit] =useState(true);
  const [habilitados, setHabilitados] = useState({});
  const [dados, setDados] = useState([]);
  const [price, setPrice] = useState({});
  const [audioReady, setAudioReady] = useState(false);
  const [calling, setCalling] = useState(false);
  const [notsender, setNotSender] = useState(false);
  const [open, setOpen] = useState(false);
  const [online_offline, setOnline_ofline] = useState("inativo");
  const [remetente, setRemetente] = useState(null);
  const [farm_date, setFarm_Date] = useState({nome_farm:null,telef_farm:null});
  const [estado, setStatus]= useState('recusado');
  const [actualizar, setActualizar] = useState(false);
  const [limpador,setLimpador] = useState(false);
  const [teste,setTeste] = useState(false);
  const [teste2,setTeste2] = useState(false);
  const [dataPedidos, setDatePedidos] = useState([]);
  const {user} = useAuth();

  //const socket = criarSocket(user.id);
  const userRole = {user: user.id};
  socket_control(user.id);
  // Primeiro contacto do utilizador desbloqueia o AudioContext
  const enableAudio = async () => {
    await soundManager.init();
    setAudioReady(true);
  };

  if (calling && audioReady) {
    soundManager.startOrderAlert("self med");
    } else {
    soundManager.stopOrderAlert();
  };
  // Limpa o AudioContext quando o componente desmontar
  useEffect(() => {
    return () => {
      soundManager.destroy();
    };
  }, []);

  const mensagem= 'Processando o pedido... Por favor aguarde!';

 /*useEffect(()=>{
     const handleProduto = async(arg, remetente, farm,telefone, callback) => {
        const farm_date = {nome: farm, cell: telefone};
        setInfo(arg);
        setRemetente(remetente);

        try{
          const dados = {produt: arg[0].nome, user:user.id};
          const response = await fetch(`${import.meta.env.VITE_API_URL}/get_produt_inBig_role`,{
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify(dados)
          });

          const data =  await response.json();

          const dado = data.data
          if(response.status!== 200) return console.log(response.status);

          setTimeout(()=>{socket.emit('resp_pedido', dado, remetente,farm_date)},3000);
          callback({status:true})
        }catch(err){
          callback({status:false})
        }
        
        socket.emit('Farmacia', mensagem, remetente);

        setTimeout(()=>{setOpenCall(false),setCalling(false)},30000);
      }
     socket.on('Produto', handleProduto);
      
   return () => {
    socket.off('Produto', handleProduto);
   };
 },[]);*/

 function handle_Cancel_Call(){
    setActualizar(verdade => !verdade);
    setOpenCall(false);
    setCalling(false);
  }

  /*function anshwer (){
   // setStatus('aceito');
    //setLimpador(verdade => !verdade);  
    setCalling(false);
    //setOpenCall(false)
    socket.emit('cancelar','cancelado')
    socket.emit('Farmacia', mensagem, remetente);
  };*/

  const handleChengRadio = (event)=>{
    setOnline_ofline(event.target.value);
  };

  /*const adicionarItem = (valor)=>{
    setDados((prev)=>[...prev, valor]);
  };

  const removerItem = (valor)=>{
    setDados((prev)=> prev.filter((item)=> item.id !== valor.id))
  };

  const handleCheng = (e,id)=>{
    const name = e.target.name;
    const value = e.target.value;
    setDados((prev=> prev.map(item => item.id == id ? {...item, [name]: value} : {...item})))
  };*/

  const x = ()=>{
    const pedido = dados.length > 0;
    if(!pedido){
      setNotSender(true);
      return alert('Selecione os pedidos disponivel');
    }
    //socket.emit('resp_pedido', dados, remetente, farm_date);
    setNotSender(false);
    setOpenCall(false);
    setIden_show(false);
    setHabilitados({});
  }

  const can = ()=>{
    setCalling(false);
    setOpenCall(false);
  }

 useEffect(()=>{
  async function fetchData() {
    const dataProdut = await getDataProdut(userRole);
    setDatePedidos(dataProdut)
  }

  fetchData();

  return()=>{
    fetchData();
  }
 },[])
  
 /*useEffect(()=>{
    async function fetchData (){
      if(!user?.id)return;
      const userRole = {user: user.id}
      
      const response = await fetch(`${import.meta.env.VITE_API_URL}/pedidos_farm`,{
          method: "POST",
          headers: {"Content-Type":"application/json"},
          body: JSON.stringify(userRole)
        }
      );

      const data =  await response.json();
      if(response.status !== 200) return;
      setDatePedidos(data.data);
    }

    fetchData();

    return()=>{
      fetchData();
    }

  },[])*/

  return(
    <div className={styles.container}>
      <div className={styles.div}>
        <div onClick={()=>setOpen(true)} className={styles.div}>
          <div className={styles.divmenu}></div>
          <div className={styles.divmenu}></div>
          <div className={styles.divmenu}></div>
        </div>
          <h2 className={styles.titlo}>SelfMed</h2>
        <div className={styles.divForUser}>
          <FaUserCircle className={styles.avatar}/><span className={styles.spanUsuario}>{user.nome}</span>
        </div>          
        <Overlay onClose={()=>setOpen(false)} className={`${styles.overlar} ${ open ? styles.overlayW : ""}`}></Overlay>
      </div>
      <div className={styles.content}>
        <div className={styles.status_group}>
          <input type="radio"  name="status" value="inativo" id="inativo" 
            checked={online_offline === "inativo"}
          onChange={handleChengRadio}/>
          <label htmlFor="inativo" className={ online_offline === "inativo" ?`${styles.label} ${styles.inativo}` : styles.label}>Offline</label>
          <input type="radio" name="status" value="ativo" id="ativo"
            checked={online_offline === "ativo"}
           onChange={handleChengRadio}/>
          <label htmlFor="ativo" onClick={()=>{setCalling(true),enableAudio}} className={online_offline === "ativo" ? `${styles.ativo} ${styles.label}`:styles.label}>Online</label>
        </div>
        <div className={styles.teste}>
          <div className={styles.vertical_flax_conteiner}>
            <div  className={styles.card}>
              <h3>Pedidos</h3>
              <div onClick={()=>{}} className={styles.contentCard}>
              </div>
            </div>
            <div onClick={()=>navigate('/add_produts')}  className={styles.card}>
              <h3>Produtos</h3>
              <div  className={styles.contentCard}></div>
            </div>
            <div  className={styles.card}>
              <h3>Reservas</h3>
              <div onClick={()=>{}} className={styles.contentCard}></div>
            </div>
            <div  className={styles.card}>
              <h3>Entregas</h3>
              <div onClick={()=>{}} className={styles.contentCard}></div>
            </div>
          </div>
          <div className={styles.horizontal_flax_conteiner}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th >No Pedido</th>
                    <th>Nome do Produto</th>
                    <th>Forma</th>
                    <th>Preço Unitario</th>
                  </tr>
                </thead>
                <tbody>
                  { dataPedidos && dataPedidos.map((item)=>(
                      <tr key = {item.id}>
                      <td>{item.id}</td>
                      <td>{item.produt_name}</td>
                      <td>{item.produt_forma}</td>
                      <td>{item.produt_preço}</td>
                    </tr>
                  ))}
                  
                  </tbody>
              </table>
          </div>
        <br />
        <br />
        {/*<button
            disabled={!audioReady}
            onClick={() => setCalling(true)}
          >
            📞 Nova chamada
        </button>
        <button
          disabled={!calling}
          onClick={() => setCalling(false)}
        >
          ❌ Cancelar chamada
        </button>
        <p>
            Estado:{" "} {localStorage.getItem('roleId')}
          <strong>
              {calling ? "Chamando..." : "Sem chamada"}
          </strong> </p>*/}
            
        
        </div>
        <Modal isOpen={openCall} texto={"Self-medi"} 
          anshwer={()=>{setIden_show(true); anshwer(); setCall((verdade)=>!verdade)}} 
          sender={x} cancel={()=>{handle_Cancel_Call()}} tosend={notsender}>
                  <p className={iden_show ? `${styles.p_element} ${styles.p_element_show}`:`${styles.p_element}`}>Cliente em espera ⏳... </p>
                  <div className={styles.d1}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th className={styles.tr_tbl_th}>Nome</th>
                        <th className={styles.tr_tbl_th}>Forma</th>
                        <th className={iden_show ? ` ${styles.tr_tbl_th}` : `${styles.tr_tbl_th_hiden}`}>Preço</th>
                        <th className={iden_show ? ` ${styles.tr_tbl_th}` : `${styles.tr_tbl_th_hiden}`}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {info.map((item)=>(
                        <tr key={item.id}>
                          <td className={styles.td}>{item.nome}</td>
                          <td className={styles.td}>{item.forma}</td>
                          <td className={iden_show ? ` ${styles.td}` : `${styles.td_hiden}`}><input type="text" name="price" value={dados.price} onChange={(evento)=>{handleCheng(evento,item.id)}}  className={styles.input_in_td_table} disabled={!habilitados[item.id]}/></td>
                          <td className={iden_show ? ` ${styles.td}` : `${styles.td_hiden}`}><input type="checkbox" checked={habilitados[item.id] || false}
                              onChange={(e) => {
                              setHabilitados((prev) => ({
                                ...prev,
                                [item.id]: e.target.checked
                              })); !habilitados[item.id] ? adicionarItem(item) : removerItem(item)
                            }}
                          className={styles.input_chekbox_in_td_table} onClick={()=>setabilit(false)}/></td>
                        </tr>
                      ))}
                      </tbody>
                  </table>
                  </div>
        </Modal>
      </div>
      
    </div> 
  )
}
export default Farmacia;