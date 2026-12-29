import styles from './produtos.module.css'
import { useNavigate } from 'react-router-dom';
import { useState,useEffect, useReducer } from 'react';
import { FaPhone,FaUserCircle } from "react-icons/fa";
import Overlay from '../components/overlay'
import Modal from '../components/simples_modal/modal';
import { useAuth } from '../hooks/AuthContext';
import { cache } from 'react';
import { socket_control } from '../../utiles/socket_control';
import { Modal_component } from '../components/modal_component/modal_component';

async function fetchDataProdut(usuario){
  const response = await fetch(`${import.meta.env.VITE_API_URL}/get_big_role_produt/${usuario}`);
    const data =  await response.json();
    if(response.status!== 200) return; 

  return data.data;
};

const getDataProdut = cache( async (usuario)=>{
  return fetchDataProdut(usuario);
});

function Produtos (){
    
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const [dbProduts, setDBProdutos] = useState ([]);
    const [select_inputs,setSelect_inputs] = useState('');
    const [user_produt, setUser_produt] = useState([]);
    const [atualizar,setAtualizar] = useState(false);
    const [openModal,setOpenModal] = useState(false)
    const [selectedData, setSelectedData] = useState('')
    const [inputs, setInputs] = useState({
        marca:'' , forma:'', stock:'', preço:''
    });

    const [alerta, setAlerta] = useState({
        nome:'',
        marca:'', 
        forma:'',
        stock:'', 
        preço:'',
        error:'',

    });

    const [alerta_modal, setAlerta_modal] = useState({
        marca:'', 
        forma:'',
        stock:'', 
        preco:'',
    });

    const {user,loading} = useAuth();
   const teste = socket_control(user.id);
  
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
    },[]);

    const handleChange_select = async(e) =>{
        setSelect_inputs(e.target.value);
        try{
            const dados = select_inputs;
            const response = await fetch(`${import.meta.env.VITE_API_URL}/db_produts`);
            const data =  await response.json();
            if(response.status!== 200) return; 
            const myArray = data.data;
            const index = myArray.findIndex((item)=>item.nome === e.target.value)
            const forma = myArray.at(index)
            setInputs(values =>({...values, forma : forma.forma})) // actualiza o estado input e renderiza no htm form input forma
        }catch(err){
            console.log(err.message); 
        }
    };

    function handleChange (e){
        const name = e.target.name;
        const value = e.target.value;
        setInputs(values => ({...values, [name]: value}))
    };


    useEffect(()=>{
        if(!user?.id) return;
        const userRole = user.id;
        async function fetchData() {
            const dataProdut = await getDataProdut(userRole);
            setUser_produt(dataProdut)
        }
    
        fetchData()
        
        return()=>{
            fetchData();
        }
    },[])

    /*useEffect(()=>{
        if(!user?.id) return;
        async function buscar_big_role_produto(usuario) {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/get_big_role_produt/${usuario}`);
            const data =  await response.json();
            if(response.status!== 200) return; 
            setUser_produt(data.data);
        } 
        buscar_big_role_produto(user.id);
        
    },[atualizar]);*/
    
    async function handleSubmit (e){
        e.preventDefault();
        
        if(!select_inputs){ 
            setAlerta(preve=>({...preve, nome: "Nome obrigatório"}));
            setTimeout(()=>{setAlerta("")},3000)
            return;
        };

        if(!inputs.marca){ 
            setAlerta(preve=>({...preve, marca: "Marca é obrigatório"}));
            setTimeout(()=>{setAlerta("")},3000)
            return;
        };

        if(!inputs.forma){ 
            setAlerta(preve=>({...preve, forma: "Forma é obrigatório"}));
            setTimeout(()=>{setAlerta("")},3000)
            return;
        };

        if(!inputs.stock){ 
            setAlerta(preve=>({...preve, stock: "Estoque é obrigatório"}));
            setTimeout(()=>{setAlerta("")},3000)
            return;
        };

        if(!inputs.preço){
            setAlerta(preve=>({...preve, preço: 'Preço é obrigatório'}));
            setTimeout(()=>{setAlerta("")},3000);
            return;
        }
        
        const dados = {
            nome: select_inputs,
            marca: inputs.marca,
            forma: inputs.forma,
            stock: inputs.stock,
            preco: inputs.preço,
            user: localStorage.getItem('roleId')
        };
        setSelect_inputs('');
        setInputs({
            marca:"",
            forma:"",
            stock:'',
            preço:"",
        });
        
        try{
         const response = await fetch(`${import.meta.env.VITE_API_URL}/big_role_produt`,{
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify(dados)
        });
        
        const data = await response.json();
        if(response.status !== 201){
            setAlerta(preve=> ({...preve, error: data.message}));
            setTimeout(()=>{setAlerta("")},3000); 
            return
        }
        setAtualizar((anterio )=> !anterio)
        return alert(data.message);
        
       }catch(err){
        //setPopup({type: 'error', open:true})
        setAlerta(preve=>({...preve, error: 'Error Interno do Servidor'}));
        setTimeout(()=>{setAlerta("")},3000); 
        return;
       }
    }

   async function handleSubmitModal(e){
        e.preventDefault();
        const produtId = selectedData.id;
        const user_and_produtId = {usuario: user.id, produtId: produtId};
        const formData =  new FormData(e.target);
        const dados = Object.fromEntries(formData.entries());
        dados.usuario_idProduto = user_and_produtId;
          if(dados.marca === ''){ 
            setAlerta_modal(preve=>({...preve, marca: "Marca é obrigatório"}));
            setTimeout(()=>{setAlerta_modal("")},3000)
            return;
        };

        if(dados.forma === ''){ 
            setAlerta_modal(preve=>({...preve, forma: "Forma é obrigatório"}));
            setTimeout(()=>{setAlerta_modal("")},3000)
            return;
        };

        if(dados.preco === ''){
            setAlerta_modal(preve=>({...preve, preco: 'Preço é obrigatório'}));
            setTimeout(()=>{setAlerta_modal("")},3000);
            return;
        }

        if(dados.stock === ''){ 
            setAlerta_modal(preve=>({...preve, stock: "Estoque é obrigatório"}));
            setTimeout(()=>{setAlerta_modal("")},3000)
            return;
        };

        try{
        const response =
        await fetch(`${import.meta.env.VITE_API_URL}/user_farm_update_big_role_produt`,{
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify(dados)
        });
        
        const data = await response.json();
        if(response.status !== 201){
            return alert(data.message);
        }
        setAtualizar((anterio )=> !anterio);

        setTimeout(()=>setOpenModal(false));
        return alert (data.data);
        
       }catch(err){
        setAlerta(preve=>({...preve, error: 'Error Interno do Servidor'}));
        //setTimeout(()=>{setAlerta("")},3000); 
        return;
       }
    }

    return(
        <div className={styles.container}>
            <div className={styles.divContainer}>
                <div onClick={()=>setOpen(true)} className={styles.div}>
                    <div className={styles.divmenu}></div>
                    <div className={styles.divmenu}></div>
                    <div className={styles.divmenu}></div>
                </div>
                <h2 className={styles.titlo}>SelfMed</h2>
                <div className={styles.divForUser}>
                    <FaUserCircle className={styles.avatar}/><span className={styles.spanUsuario}>{localStorage.getItem('nome')}</span>
                </div>
                <Overlay onClose={()=>setOpen(false)} className={`${styles.overlar} ${ open ? styles.overlayW : ""}`}></Overlay>
            </div>
            <div className={styles.content}>
                <div className={styles.teste}>
                    <div className={styles.horizontal_flax_conteiner}>
                        <div  className={styles.card} onClick={()=>navigate('/farm')}>
                            <h3>Pedidos</h3>
                            <div  className={styles.contentCard}></div>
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
                    <div className={styles.container_for_addProduts}>
                        <form onSubmit={handleSubmit} className={styles.form}>
                            <label htmlFor="" className={styles.label}>Nome do produto*</label>
                            <select onChange={handleChange_select} name="produto_name" id="" 
                            className={`${styles.inputs} ${styles.inputs_select}`} 
                            value={select_inputs}>
                               <option  value="">Selecionar</option>
                                {dbProduts.map(item=>(
                                    <option value={item.nome} key={item.id} >{item.nome}</option>
                                ))}
                            </select>
                            <span>{alerta.nome}</span>
                            <label htmlFor="" className={styles.label}>Forma*</label>
                            <input type="text" name='forma' value={inputs.forma} className={styles.inputs} onChange={handleChange} readOnly={true}/>
                            <span>{alerta.forma}</span>
                            <label htmlFor="" className={styles.label}>Marca*</label>
                            <input type="text" name='marca' value={inputs.marca} className={styles.inputs} onChange={handleChange}/>
                            <span>{alerta.marca}</span>
                            <label htmlFor=""> Estoque disponivel*</label>
                            <input type="number"  name='stock' value={inputs.stock} className={styles.inputs} onChange={handleChange}/>
                            <span>{alerta.stock}</span>
                            <label htmlFor="" className={styles.label}>Preço*</label>
                            <input type="number" name='preço' value={inputs.preço} className={styles.inputs} onChange={handleChange} />
                            <span>{alerta.preço}</span>
                            <input type="submit" className={styles.input_submit}/>
                            <span>{alerta.error}</span>
                        </form>
                    </div>

                    <div className={styles.container_for_display_produts}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                <th >Nome do Produto</th>
                                <th>Marca</th>
                                <th>Forma Farmaceutica</th>
                                <th>Estoque</th>
                                <th>Preço Unitário</th>
                                </tr>
                            </thead>
                            <tbody>
                                {user_produt.map(item=>(
                                 <tr key={item.id}>
                                    <td onClick={()=>{setOpenModal(true);setSelectedData(item)}} ><p className= {styles.editSpan}>Editar</p>{item.produt_nome}</td>
                                    <td>{item.marca}</td>
                                    <td>{item.forma}</td>
                                    <td>{item.stock}</td>
                                    <td>{item.produt_price}</td>
                                </tr>
                                ))}
                            </tbody>
                        </table> 
                    </div>
                </div>
                <Modal isOpen={openModal} onClose={()=>setOpenModal(false)} className={styles.modal}>
                    <h3>Editar Produto</h3>
                    <form onSubmit={handleSubmitModal} className={styles.modalForm}>
                        <label htmlFor="" className={styles.label}>Nome do Produto</label>
                        <input type="text" name='nome' defaultValue={selectedData.produt_nome} className={`${styles.inputs} ${styles.disabled_Inputs}`} readOnly={true}/>
                        <label htmlFor="" className={styles.label}>Marca</label>
                        <input type="text" name='marca' defaultValue={selectedData.marca} className={styles.inputs} />
                        <span>{alerta_modal.marca}</span>
                        <label htmlFor="" >Forma Farmaceutica</label>
                        <input type="text" name='forma' defaultValue={selectedData.forma} className={styles.inputs}/>
                        <label htmlFor="" className={styles.label}>Preço</label>
                        <input type="number" name='preco' defaultValue={selectedData.produt_price} className={styles.inputs} />
                        <span>{alerta_modal.preco}</span>
                        <label htmlFor=""  className={styles.label}>Estoque Existente</label>
                        <input type="number" name='stock' defaultValue={selectedData.stock} className={styles.inputs}/>
                        <span>{alerta_modal.stock}</span>
                        <button className={styles.input_submit}>Salvar</button>
                    </form>
                </Modal>
                <Modal_component openModal={teste}/>
            </div>
        </div>
    )
}
export default Produtos;