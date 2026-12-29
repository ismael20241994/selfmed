import { saveData,getData, registrar, userLogin, roles_login } from '../services/userServer.js';
import { getCateg, nameClinic, pacSave, getConsultas, 
    allPacs, pacDate, deletar, apagar, getAllConsult, updateEstado,getAllRegistedClinica,
actualizarClinica, adicionarClinica, solic_atestado, get_solic_atestado, get_all_atestado,
update_atestado,get_produts_farmac,db_get_pedidos,save_produts_in_big_role_produt, 
get_big_role_produt, big_role_produt_update,get_produt, get_search_produt} from '../repositorio/respo.js';
import url from 'url';

export async function salvarDado(req, res) {
    try{
        const dados = {
            nome:req.body.nome,
            nid: req.body.nid,
            imagem: req.file.filename
        }
        console.log('dados:',dados)
        const resposta = await saveData(dados);
       
        if(!resposta.status){
            res.status(400).json({message: resposta.message});
            return;
        }
        res.status(201).json(resposta.data);
        
    }catch(err){
        console.log('error:', err.message);
    }
};

export async function buscarDado(req,res) {
    try{
        const dados = req.query;
        const resposta = await getData(dados);

        if(!resposta.status){
            res.status(400).json({message: resposta.message});
            return;
        }

        res.status(200).json(resposta);
    }catch(err){
        console.log('error',err.message);
    }
};

export async function getEspe(req, res) {
    try{
        const resposta = await getCateg();
        if(!resposta.status){
            res.status(400).json({message: resposta.message});
            return;
        };
        res.status(200).json(resposta);
    }catch(err){

    }
   
};

export async function getClinicName(req, res) {
   try{
    const parsedUrl = url.parse(req.url,true);
    const dado = parsedUrl.query;
    const resposta = await nameClinic(dado.espe);
    if(!resposta.status){
        res.status(400).json({message: resposta.message});
        return;
    }
    res.status(200).json(resposta);
   }catch(err){

   }
};

export async function savepacClient(req, res) {
    try{
        const resposta = await pacSave(req.body)
        if(!resposta.succes){
            res.status(404).json({message: resposta.message});
            return;
        }
      return  res.status(200).json(resposta.data);
        
    }catch(err){
        console.erro('erro durante a marcação de consulta', err.message);
      res.status(500).json({message: 'Erro na marcação de consulta!' })
    }
};

export async function consultas ( req, res){
    try{
        const dado = req.params.pac;
        const resposta = await getConsultas(dado);
         if(!resposta.status){
            res.status(400).json({
                status: resposta.status,
                message: resposta.message});
            return;
        }
        res.status(200).json({
            status: resposta.status,
            message: resposta.message});
    }catch(err){
        res.status(500).json({message: err.message})
    }
};

export async function regis(req, res){
    try{
         
      const resposta = await registrar(req.body); 
      if(!resposta.success){
           return res.status(404).json({
                message: resposta.message,
            });
            
        }
      res.status(200).json(resposta.message);
      //console.log('erro na criacao de conta')
    }catch(err){
        res.status(500).json({message: err.message})
    }
};

export async function login (req, res){
    try{
        const resposta = await userLogin(req.body);
        if(!resposta.success){
           return res.status(404).json({
                message: resposta.message,
            });
            
        }
        res.status(200).json({
            data: resposta.data,
            token: resposta.token
        });

    }catch(err){
        res.status(500).json({message: 'Error interno do servidor'})
    }
};

export async function getAlllPacs(req,res) {
    try{
        const resposta = await allPacs();
        if(!resposta.success){
          return  res.status(404).json({message: resposta.message})
        }
       
       return res.status(200).json(resposta.data)

    }catch(err){
        console.log(err.message)
       return res.status(500).json({message:"Error interno do servidor"})
    }
}

export async function updateUser(req,res){
    try{
        const resposta = await pacDate(req.body);
        if(!resposta.success){
            return res.status(404).json({message: resposta.message});
        }
        return  res.status(200).json({data: resposta.data});
    }catch (err){
        return res.status(500).json({message: err.message});
    }
} 

export async function verifyToken(req, res) {
    switch(req.user.role){
        case 'user': 
            const user_role = req.user.role;
            const user_pac = req.user.roleId;
            const user_nome = req.user.nome;
            const dados_usuario = {role: user_role, id: user_pac, nome: user_nome,}
            try{
                if(!req.user){
                    return res.status(404).json({message:"Não autorizado"})
                }
                res.status(200).json(dados_usuario)
            }catch(err){
                res.status(500).json({success: false})  
            } 
        break;
        case 'farm':
            const role = req.user.role;
            const id = req.user.roleId;
            const nome = req.user.nome
            const dados = {role: role,id: id, nome: nome}
            try{
                if(!req.user){
                    return res.status(404).json({message:"Não autorizado"})
                }
                res.status(200).json(dados)
            }catch(err){
            res.status(500).json({success: false})  
            }
        break
    }
    
}

export async function deletarConsultas (req,res) {
    const dado = req.params.id;
    try{
        const resposta = await deletar(dado)
        if(!resposta.success){
            return res.status(404).json({message: resposta.message});
        }
        res.status(200).json(resposta.data)
      
    }catch(err){
        res.status(500).json('Error interno do servidor!')
    }
};

export async function deletarPAc(req, res) {
    const dado = req.params.id;
    try{
        const resposta = await apagar(dado)
        if(!resposta.success){
            return res.status(404).json({message: resposta.message});
        }
        res.status(200).json(resposta.data)
    }catch(err){
        res.status(500).json('Error interno do servidor!')
    }
};

export async function todasConsultas(req, res) {
     try{
        const resposta = await getAllConsult()
        if(!resposta.success){
            return res.status(404).json({message: resposta.message});
        }
        res.status(200).json(resposta.data)
    }catch(err){
        res.status(500).json('Error interno do servidor!')
    }
};

export async function actualizarEstado(req,res) {
    const dados = req.body;
    try{
        const resposta = await updateEstado(dados)
        if(!resposta.success){
            return res.status(404).json({message: resposta.message});
        }
        res.status(200).json(resposta.data)
     
    }catch(err){
        res.status(500).json('Error interno do servidor!')
    }
};

export async function getClinica(req, res) {
    try{
        const resposta = await getAllRegistedClinica();
        if(!resposta.success){
            return res.status(404).json({message: resposta.message});
        }
        res.status(200).json(resposta.data)
    }catch(err){
        res.status(500).json('Error interno do servidor!')
    }
};

export async function updateClinic(req,res) {
    const data = req.body;
    try{
        const resposta = await actualizarClinica(data);
        if(!resposta.success){
            return res.status(404).json({message: resposta.message});
        }
        res.status(200).json(resposta.data);
    }catch(err){
        console.log(err.message)
    }
};

export async function addClinic(req,res) {
    const data = req.body;
    try{
        const resposta = await adicionarClinica(data);
        if(!resposta.success){
            return res.status(404).json({message: resposta.message});
        }
        res.status(200).json(resposta.data);
    }catch(err){
        console.log(err.message);
    }

};

export async function atestado(req,res) {
    const data = req.body;
    try{
        const resposta = await solic_atestado(data);
        if(!resposta.success){
            return res.status(404).json({message: resposta.message});
        }
        res.status(200).json(resposta.data);
    }catch(err){
        res.status(500).json('Error interno do servidor!')
    }
};

export async function getSolicAtestado(req, res) {
    try{
        const dado = req.params.pac;
        const resposta = await get_solic_atestado(dado);
         if(!resposta.success){
         return res.status(404).json({message: resposta.message});
        }
        res.status(200).json(resposta.data);
    }catch(err){
        res.status(500).json({message: 'Error interno do servidor'})
    }
}

export async function todos_atestados(req, res) {
    try{
        const resposta = await get_all_atestado();
        if (!resposta.success){
            return res.status(404).json({message:resposta.message})
        }
       return res.status(200).json(resposta.data);
    }catch(err){
        res.status(500).json({message: "Error interno do servidor"})
    }
}

export async function actualizar_atestado(req, res) {
    try{
        const data = req.body;
        const resposta = await update_atestado(data);
        if (!resposta.success){
            return res.status(404).json({message:resposta.message})
        }
       return res.status(200).json(resposta.data);
    }catch(err){
        res.status(500).json({message: "Error interno do servidor"})
    }
}

export async function login_for_roles(req, res) {
   try{
        const data = req.body;
        const resposta = await roles_login(data);
        if (!resposta.success){
            return res.status(404).json({message:resposta.message})
        }
       return res.status(200).json({token: resposta.token});
    }catch(err){
        res.status(500).json({message: "Error interno do servidor"})
    } 
}

export async function produto_farmacia(req, res) {

    try{
        const resposta = await get_produts_farmac();
        if(!resposta.success){
            return res.status(404).json({message:resposta.message});
        }
        res.status(200).json({data:resposta.data})
    }catch(err){
         return res.status(500).json({message: "Error interno do servidor"})
    }
};

export async function get_pedidos (req,res){
    try{
        const userRole=req.body.user;
        if(!userRole) return;
        const resposta = await db_get_pedidos(userRole);
        if(!resposta.success){
            return //res.status(404).json({message:resposta.message}); para cliente que ainda teem coluna vazia
        }
        return res.status(200).json({data:resposta.data});
    }catch(err){
         res.status(500).json({message: "Error interno do servidor"});
    }
}

export async function save_produts (req,res){
    try{
        const dados = req.body;
        if(!dados){
           return res.status(400).json({message:'Dados da requisição invalído!'})
        }
        const resposta = await save_produts_in_big_role_produt(dados);
        if(!resposta.success){
           return res.status(400).json({message:resposta.message});
        }
        return res.status(201).json({message: resposta.data});
    }catch(err){
        return console.log('save_produt_erro:'.err.message)
    }
}

export async function big_role_produt_2User (req,res){
    try{
        const user = req.params.user;
        if(!user){
           return res.status(400).json({message:'Dados da requisição invalído!'})
        }
        const resposta = await get_big_role_produt(user);
        if(!resposta.success){
           return res.status(404).json({message:'Recurso não existe'});
        }
        return res.status(200).json({data:resposta.data}) ;
    }catch(err){

    }
}

export async function update_big_role_produt_inUser(req,res) {
    try{
        const dados = req.body;
        if(!dados){
           return res.status(400).json({message:'Dados da requisição invalído!'})
        }
        const resposta = await big_role_produt_update(dados);
        if(!resposta.success){
           return res.status(204).json({message: resposta.message});
        }
        return res.status(201).json({data:resposta.data}) ;
    }catch(err){

    } 
}

export async function produt_inBig_role(req,res) {
    try{
        const dados = req.body;
        if(!dados){
           return res.status(400).json({message:'Erro interno de busca!'});
        }
        const resposta = await get_produt(dados);
        if(!resposta.success){
           return res.status(204).json({message: resposta.message});
        }

        return res.status(200).json({data:resposta.data}) ;
    }catch(err){

    } 
}

export async function get_search_produt_name(req,res) {
    try{
        const dados = req.query.produto;
        if(!dados){
           return res.status(400).json({message:'Erro interno de busca!'});
        };

        const resposta = await get_search_produt(dados);
        if(!resposta.success){
           return res.status(204).json({message: resposta.message});
        };

        return res.status(200).json(resposta.data) ;
    }catch(err){

    } 
}

