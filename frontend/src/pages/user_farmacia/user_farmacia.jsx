import styles from './User_farmacia.module.css';
import { useState, useEffect,createContext, useContext } from 'react';
import { useNavigate, Link, useLocation } from "react-router-dom";
import {FaClock, FaCheckCircle, FaTimesCircle, FaFileSignature,
FaFileAlt,FaCalendarCheck, FaPlus,FaUserCircle,FaShoppingCart,FaSpinner,
FaSearch,FaHourglassHalf, FaMotorcycle} from "react-icons/fa";
import { LuCalendarCheck2 } from "react-icons/lu";
import Overlay from '../components/overlay';
import Modal from '../components/modal2/modal';
import Popup from '../components/popup2/popup';
import {LoaderCircule} from '../components/loader/loader';
import { criarSocket } from '../../services/sockets.js';
import { soundManager } from '../../services/soudManager.js';
import {MdShoppingBag} from "react-icons/md";
import { objecto_pedido } from '../../services/object_pedido.js';
import { useAuth } from '../hooks/AuthContext.jsx';
import { useDebounce } from '../../hooks/useDebounce.jsx';
import { ManegerGeolocation } from '../../hooks/usegeolocationManeger.js';
import {useGeolocation} from '../../hooks/useGeoLocation.js';

function User_farmacia  (){
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const [atualisar, setAtualisar] = useState(false);
    const [atestados, setAtestados] = useState([]);
    const [showTab, setShowTab] = useState(false);
    const [alerta, setAlerta] = useState("");
    const [popup, setPopup] = useState(false);
    const [popupC, setPopupC] = useState(false)
    const [popupInf, setPopupInf] = useState(false);
    const [openModal, setOpenModal] = useState(false);
    const [pedido,setPedido] = useState([]);
    const [info, setInfo] = useState('');
    const [farm,setFarm] = useState('');
    const [dados, setDados] = useState([]);
    const [dbProduts, setDBProdutos] = useState ([]);
    const [popUpAtrasado, setPopUpAtrasado] = useState(false);
    const [nomeProduto, setNomeProuto] = useState('');
    const [result_pesquisa, setResult_pesquisa] = useState([]);
    const pesquisa = useDebounce(nomeProduto,400); // Hook personalizado useDebounce cuida para que o front nao faça requisioes ao back a cada mudança no input
    const {user} = useAuth();
    const remetente =  user.id;
    const socket = criarSocket(remetente);    
    const state = useGeolocation();
   const cordenadas= ManegerGeolocation(state);
   const dados_usuario = {id: remetente, lat: cordenadas.lat, lon: cordenadas.lon}
   
   useEffect(()=>{
        if(cordenadas.loading) return setPopupInf(true);
        setPopupInf(false)
    },[cordenadas])

    function socket_function(dados,dados_usuario){
        setPopup(true);
        socket.emit('pedido', dados,dados_usuario); // usar essa logica para controlar a abertura do popup se o socket for realmente enviado
       /* setTimeout(()=>{setPopup(false)},15000)*/
    }  

    socket.on('feedback',(arg)=>{
        if(!arg) return;
        setTimeout(()=>{
            setPopup(false);
            setInfo(arg);
        },3000);
    })

    useEffect(()=>{
        const handle_socket = (arg,farm)=>{
            if(!arg) return;
          setPedido(arg);
          setPopup(false)
          setOpenModal(true); 
          setFarm(farm);
        }
        socket.on('resp_pedido',handle_socket);
       // return () => {
       //    socket.off('resp_pedido', handle_socket);
       // };
    },[]);

    useEffect(()=>{
        const handle_notFound = (arg)=>{

            const message1 = 'mensagem 1';
            const message2 = 'messagem 2';
            switch(arg.type){
                case 1:
                  alert(arg.mensagem);
                  setPopup(false);
                break;
                case 2:
                   alert(arg.mensagem);
                   setPopup(false);
                break 
            }           
        }
        socket.on('not_found',handle_notFound);
        
       return () => {
        socket.off('not_found', handle_notFound);
       };
    },[]);
    
    useEffect(()=>{
        async function buscar_produto() {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/db_produts`);
            const data =  await response.json();
            if(response.status !== 200) return; 
            setDBProdutos(data.data);
        } 
         buscar_produto(); 
          return ()=>{
            buscar_produto();
          }
    },[atualisar]);

    useEffect(()=>{
        const handliPesquisa = async()=>{

            if (pesquisa.trim().length < 2) {
                setResult_pesquisa([]);
                setAtualisar(anterior => !anterior)
                return;
            }
            
            try{
              const response = await fetch(`${import.meta.env.VITE_API_URL}/pesquisar_produto?produto=${encodeURIComponent(pesquisa)}`);
              const data =  await response.json(); 
              if(response.status !== 200)return setAtualisar(anterior => !anterior);
                setResult_pesquisa(data);
               setAtualisar(true)
                setDBProdutos(data)
            }catch(err){

            } 
        }
        handliPesquisa();
    },[pesquisa])
    return(
            <div className={styles.container}>
                <div className={styles.div_head}>
                    <div onClick={()=>setOpen(true)} className={styles.div}>
                        <div className={styles.divmenu}></div>
                        <div className={styles.divmenu}></div>
                        <div className={styles.divmenu}></div>
                    </div>
                    <h2 className={styles.titlo}>SelfMed</h2>
                    <FaUserCircle className={styles.avatar}/><span className={styles.spanUsuario}>{user.nome}</span>
                    <Overlay onClose={()=>setOpen(false)} className={`${styles.overlar} ${ open ? styles.overlayW : ""}`}></Overlay>
                </div>
                <div className={styles.containerDi}>
                    <div onClick={()=>navigate('/pac')} className={styles.divIcon}><FaFileSignature className={styles.icon}/><span className={styles.spanIcon}>Agendar Consultas</span></div>
                    <div onClick={()=>navigate('/list')} className={styles.divIcon}><LuCalendarCheck2 className={styles.icon}/><span>Consultas Agendadas</span></div>
                    <div onClick={()=>navigate('/atestado')} className={styles.divIcon}><FaFileAlt className={styles.icon}/><span>Solicitar Atestado</span></div>
                    <div onClick={()=>navigate('#')} className={styles.divIcon}><FaPlus className={styles.icon}/><span>Farmacia</span></div>
                    <div onClick={()=>navigate('/Car_farmacia')} className={`${styles.divIcon}`}><FaShoppingCart className={styles.icon}/><span>Carinho</span></div>
                </div>
                
                <div className={styles.content}>
                    <div className={styles.horizontal_flax_conteiner}>
                        <div  className={styles.card}>
                            <h4>Categorias</h4>
                            <div onClick={()=>{}} className={styles.contentCard}>
                            <p>IbroProfeno
                                
                            </p>
                            </div>
                        </div>
                        <div  className={styles.card}>
                            <h4>Ant-MicroBianos</h4>
                            <div onClick={()=>{}} className={styles.contentCard}>
                            <p>Metronidazol 
                            </p>
                            </div>
                        </div>

                        <div  className={styles.card}>
                            <h4>Categorias</h4>
                            <div onClick={()=>{}} className={styles.contentCard}>
                                <p>IbroProfeno 
                            </p>
                            </div>
                        </div>

                        <div  className={styles.card}>
                            <h4>Categorias</h4>
                            <div onClick={()=>{}} className={styles.contentCard}>
                            <p>IbroProfeno 
                            </p>
                            </div>
                        </div>

                        <div  className={styles.card}>
                            <h4>Categorias</h4>
                            <div onClick={()=>{}} className={styles.contentCard}>
                                <p>IbroProfeno 
                                </p>
                            </div>
                        </div>

                        <div  className={styles.card}>
                            <h4>Categorias</h4>
                            <div onClick={()=>{}} className={styles.contentCard}>
                            <p>IbroProfeno 
                            </p>
                            </div>
                        </div>
                    </div> 
                    <div className={styles.vertical_flax_conteiner}>
                        <div className={styles.conter_searchInput}>
                            <input type="text" value={nomeProduto} onChange={(e)=> setNomeProuto(e.target.value)} className={styles.search_inpt} placeholder='Pesquisar...'/>
                        </div>
                        
                        <div className={styles.div_table}>
                            <table className={styles.table}>
                                <thead>
                                    <tr >
                                        <th className={styles.th}>Nome do Produto</th>
                                        <th className={styles.th}>Forma</th>
                                    </tr>
                                </thead>
                                <tbody >
                                    {dbProduts.map(produts=>(
                                        <tr key={produts.id} onClick={()=>{socket_function(produts,dados_usuario)}}>
                                        <th className={styles.tr_tbl_th}>{produts.nome}</th>
                                        <td className={styles.td}>{produts.forma} <FaShoppingCart  onClick={(event)=>{event.stopPropagation(); alert('Adicionado ao carinho') }}  className={styles.fshopintd}></FaShoppingCart> <span>+</span></td>
                                    </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                       
                    </div>
                <Popup open={popup} title={'Pesquisando Farmácias'} message={'Aguarde...'} sp={'()'} onClose={()=>setPopup(false)} ><LoaderCircule loding={true}/></Popup>
                <Popup open={popupC} title={'Sucesso'} message={'Produto adicionado ao carrinho!'} btn={'OK'} onClose={()=>setPopupC(false)}>
                    <FaCheckCircle className={styles.icon}/>
                </Popup>
                <Popup open={popUpAtrasado} title={'Não Respondeu'} message={'Tente Novamente'} btn={'OK'} onClose={()=>setPopUpAtrasado(false)}></Popup>
                <Popup open={popupInf} title={'Actualizando sua localização'} onClose={()=>setPopupInf(false)} btn={'OK'} message={'Porfavor aguarde...'}>
                       { /*<FaCheckCircle className={styles.icon}/>*/}
                    <LoaderCircule size={40}/>
                </Popup>
                <Modal isOpen={openModal} onClose={()=>setOpenModal(false)}>
                    <div className={styles.tablecontainer}>
                        <table className={styles.table_in_modal}>
                            <caption className={styles.table_titulo}>
                                Farmacia: {farm.nome}<br/>
                                Contacto: {farm.cell}
                            </caption>
                            <thead>
                                <tr className={styles.th_modal}>
                                    <th className={styles.th_modal}>Nome</th>
                                    <th className={styles.th_modal}>Forma</th>
                                    <th className={styles.th_modal}>Preço</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pedido.map(item=>(
                                    <tr key={item.id}>
                                        <td className={styles.td_modal}>{item.produt_nome}</td>
                                        <td className={`${styles.td_modal} `}>{item.forma}</td>
                                        <td className={`${styles.td_modal} `}>{item.produt_price} MT</td>
                                    </tr>
                                ))}
                                <tr>
                                    <td className={styles.td_border_none}></td>
                                    <td className={styles.td_border_none}></td>
                                    <td><b>Total: {pedido.map((item)=>Number(item.produt_price)).reduce((total,price)=>total+price,0)} MT</b></td>
                                </tr>

                            </tbody>
                        </table>
                        
                    </div>
                    <div className={styles.div_btn_modal}>
                        <button className={styles.btn_modal} onClick={()=>objecto_pedido.reserva()}>Reservar <br/> <MdShoppingBag size={24}/></button>
                        <button className={styles.btn_modal} onClick={()=>alert('Serviço temporariamente indisponivel')}>Delivery <br/>< FaMotorcycle size={24}/></button>
                    </div>
                </Modal>
                </div>
            </div>
    )
}
export default User_farmacia;