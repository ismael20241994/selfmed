import { createPortal } from "react-dom";
import styles from './Modal.module.css';


function Modal({isOpen, onClose,children}){
    if(!isOpen) return null;
    return createPortal(
        <div className={styles.modal}>
            <div className={styles.modalContent3}>
                {children}
            </div>
        </div>,
        document.body
    );
}

export default Modal;