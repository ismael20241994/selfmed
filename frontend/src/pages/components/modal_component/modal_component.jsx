import Modal from '../modal3/modal'

export function Modal_component ({openModal,date='teste modal'}){
    if(!openModal) return;

    return  (

        <Modal isOpen={openModal}>
        <h1>data</h1>
        </Modal>
    )
}
    