import jwt from 'jsonwebtoken';
import { getUser,getUser_farm } from '../repositorio/respo.js';

export async function logar(req, res) {
  const JWT_SECRET = process.env.JWT_SECRET;
  
  try{
    const user = await getUser(req.body);
    if (!user.success) {
    throw new Error('Credencias Invalidas');
    
   }
    const dados_usuario = {nome:user.data[0].nome, id: user.data[0].roleId, role:user.data[0].role};
    const payload = {
      roleId: dados_usuario.id,
      nome: dados_usuario.nome,
      role: dados_usuario.role
    };
    const token = jwt.sign(
      payload,
      JWT_SECRET,
      { expiresIn: '1h' }
    );
    
    res.cookie("token", token, { // envia o token diretamente para o navegador e sua respectiva rotas do mesmo dominio.
      httpOnly: true, 
      secure: false,// true so se for em contexto seguro https
      sameSite: "lax",
      maxAge: 60 * 60 * 1000,
      path: "/"
    });
    
    return res.status(200).json({
    message: "Login efectuado com sucesso",
    usuario: dados_usuario
    
  });

  }catch(error){
    res.status(404).json({status:500,message: error.message});
  }
  
}

export async function logar_farm (req,res) {
  const JWT_SECRET = process.env.JWT_SECRET;
  try{
    const user_farm = await getUser_farm(req.body);
     if (!user_farm.success) {
      throw new Error('Credencias Invalidas');
    }
     
    const dados_usuario = {nome:user_farm.data[0].nome, id: user_farm.data[0].roleId, role:user_farm.data[0].role};
    const payload = {
      roleId: dados_usuario.id,
      nome: dados_usuario.nome,
      role: dados_usuario.role
    };
    const token = jwt.sign(
      payload,
      JWT_SECRET,
      { expiresIn: '1h' }
    );
    
    res.cookie("token", token, { // envia o token diretamente para o navegador e sua respectiva rotas do mesmo dominio.
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 60 * 60 * 1000,
      path: "/"
    });
    return res.status(200).json({
    message: "Login efectuado com sucesso",
    usuario: dados_usuario
    
  });
  }catch(err){

  }
}