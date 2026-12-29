import express from 'express';
const routes = express.Router();

import upload from '../middlewares/uploads.js';
import { salvarDado, buscarDado, getEspe,
 getClinicName, savepacClient, consultas,regis, login, getAlllPacs,
  updateUser, verifyToken, deletarConsultas, deletarPAc, todasConsultas, actualizarEstado,
  getClinica, updateClinic,addClinic,atestado,getSolicAtestado,
   todos_atestados,actualizar_atestado, login_for_roles,produto_farmacia,get_pedidos,
   save_produts, big_role_produt_2User, update_big_role_produt_inUser, produt_inBig_role,get_search_produt_name
} from '../controllers/userController.js';
import {logar,logar_farm} from '../controllers/authController.js'
import authenticateJWT from '../middlewares/authenticateJWT.js';

routes.post('/save',upload.single("image"),salvarDado);
routes.get('/rx',buscarDado);
routes.get('/esp',getEspe);
routes.get('/consult',getClinicName);
routes.post('/savePac',savepacClient);
routes.get('/clinica',getClinica);
routes.post('/addClinic', addClinic)
routes.post('/updateClinic',updateClinic)
routes.get('/lista/:pac',consultas);
routes.post('/singUp',regis);
routes.post('/login',logar);
routes.get('/allPac', getAlllPacs);
routes.post('/updatePac', updateUser);
routes.get('/auth', authenticateJWT, verifyToken);
routes.get('/deletar/:id',deletarConsultas);
routes.get('/removerPac/:id', deletarPAc);
routes.get('/allConsult', todasConsultas);
routes.post('/updateEstado',actualizarEstado);
routes.post('/solic_atestado', atestado)
routes.get('/solic_atestado/:pac',getSolicAtestado)
routes.get('/allAtestado', todos_atestados)
routes.post('/update_atestado', actualizar_atestado)
routes.post('/login_roles', logar_farm)
routes.get('/at',authenticateJWT, verifyToken);
routes.get('/db_produts/',produto_farmacia);
routes.post('/pedidos_farm', get_pedidos);
routes.post('/big_role_produt',save_produts);
routes.post('/user_farm_update_big_role_produt',update_big_role_produt_inUser);
routes.get('/get_big_role_produt/:user',big_role_produt_2User);
routes.post('/get_produt_inBig_role',produt_inBig_role);
routes.get('/pesquisar_produto',get_search_produt_name)

export default routes;