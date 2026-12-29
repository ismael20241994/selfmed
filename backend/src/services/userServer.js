import {createData,getImg,saveRegis,getUser} from '../repositorio/respo.js';
import {sendemail} from '../utiles/sendermailer.js'
import {body, validationResult} from "express-validator";
import jwt from 'jsonwebtoken';
import dotenv from "dotenv";
dotenv.config();

export async function saveData(data) {
  try{
    if (!data.imagem) {
      throw new Error("Imagem obrigatória");
      return;
    };

    const resposta = await createData(data);
    if(!resposta.status){
      return{
        status: resposta.status,
        message: resposta.message
      }
    };

    return{
      status: resposta.status,
      message: resposta.message
    }
    
  }catch(err){
    return{
      status: 500,
      message: 'Error interno do servidor'
    }
  }
  
};

export async function getData(dado) {
  try{
    const resposta = await getImg(dado);
    if(!resposta.status){
      return{
        status:resposta.status,
        message: resposta.message
      }
    }

    return resposta;

  }catch(err){
    return{
      status: 500,
      message: err.message
    }
  }

};

export async function registrar(params) {
 
  const pac = Math.floor(100000 + Math.random() * 900000);
  
  const dados = {
    nome: params.usuario.trim(),
    contacto: params.contacto.trim(),
    email: params.email.trim().toLowerCase(),
    senha: params.senha.trim(),
    confirSenha: params.confirSenha.trim(),
    pac: pac
  };

  try{
    const resposta = await saveRegis(dados);
    if(!resposta.success){
      return{
        success:resposta.success,
        message: resposta.message
      }
    }

   //const mailres = await sendemail(params.email, resposta.message);
    
    return{
      success: resposta.success,
      message:`Seu usuario é  ${dados.pac}`
    }
  }catch(err){
    return{
      success: false,
      message: err.message
    }
  }
};

export async function userLogin(params) {
  const JWT_SECRET = process.env.JWT_SECRET;
  const dados = {
    pac: params.usuario.trim(),
    senha: params.senha.trim()
  };

  try{
    const resposta = await getUser(dados);
    if(!resposta.success){
      return{
        success: resposta.success,
        message: resposta.message
      }
    };
    const payload = {
      pac: resposta.data[0].pac,
      senha: resposta.data[0].senha,
      role: resposta.data[0].role,
      nome: resposta.data[0].nome
    };
    const token = jwt.sign(
      payload,
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 60 * 60 * 1000,
      path: "/"
    });

    
    return{
      success: resposta.success,
      data: resposta.data[0],
      token
    }
    
  }catch(err){
    console.log(err.message)
    return{
      success: false,
      message: 'Error interno do servidor'
    }
  }
}

export async function  roles_login(params) {
 const JWT_SECRET = process.env.JWT_SECRET;
  const dados = {
    email: params.usuario.trim(),
    senha: params.senha.trim()
  };
  try{
    const resposta = await getUser_role(dados);
    if(!resposta.success){
      return{
        success: resposta.success,
        message: resposta.message
      }
    };
   
    const payload = {
      email: resposta.data[0].email,
      senha: resposta.data[0].senha,
      role: resposta.data[0].role,
      id: resposta.data[0].roleId,
      nome: resposta.data[0].nome
    };
    const token = jwt.sign(
      payload,
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    return{
      success: resposta.success,
      token
    }
    
  }catch(err){
    return{
      success: false,
      message: 'Error interno do servidor'
    }
  }}