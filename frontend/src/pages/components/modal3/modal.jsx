import styles from './Modal.module.css';
import { useEffect, useState } from 'react';
import { FaPhone } from "react-icons/fa";
function Modal({isOpen, onClose,children,texto, anshwer, sender, cancel,tosend}){
    const [iden_show, setIden_show] = useState(false);
    const [show_iden_phone, setShow_iden_phone] = useState(false);
    const [fechar, setF] = useState(false);

    const handleDrop_down = ()=>{
        setShow_iden_phone(true);
    };

    useEffect(()=>{
        if(tosend){
            setShow_iden_phone(true)
        }else{ 
            setShow_iden_phone(false);
            setIden_show(false)
        }
    },[fechar])
    
    if(!isOpen){
        return  null;
    } 
    
    return (
        <div className={styles.dropdown}>
            <h3 className={styles.h3}>{texto}</h3>
            <button onClick={()=>setIden_show((anterio)=>!anterio)} className={styles.btn_detalhe}>Detalhes V</button>
            <div className={ iden_show ? `${styles.dropdown_content} ${styles.dropdown_content_show}` : `${styles.dropdown_content}`}>
                {children}
               {/*<button onClick={onClose} className={styles.btnx}>X</button>*/}
            </div>
            <div className={ show_iden_phone ? `${styles.rounded_hiden}` : `${styles.rounded_div_red}`}><FaPhone className={show_iden_phone ? `${styles.Iconfone_hiden}` :`${styles.IconfoneRed}`} onClick={()=>cancel()}/></div>
            <div className={ show_iden_phone ? `${styles.rounded_hiden}` :`${styles.rounded_div_green}`}>
                <FaPhone onClick={()=>{
                anshwer();
                handleDrop_down();
                setIden_show((verdade)=>!verdade);
                }} className={show_iden_phone ? `${styles.Iconfone_hiden}` :`${styles.IconfoneGreen}`}/>
            </div>
            <button className={show_iden_phone ? `${styles.btn}`: `${styles.btn_hiden}`} onClick={()=>{setF((verdade)=>!verdade);sender()}} >Enviar</button>
        </div>
    );
}

export default Modal;