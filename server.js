import express from  "express";
import cors from "cors";
import pool from "./database.js";//precisa colocar a extensão .js
 // so digitar POOL que o import aparece automatica



const app = express();


app.use(express.json());
app.use(cors());



//------------------PARA ESTUDOS-------------------------------//



    //const users = [  //banco de memoria
        //{
        //id: 1,
        //name: "Eric Gregorio",
        //email: "eric@eric.com"
       // },
        //{
        //id: 2,
        //name: "Gregorio Aquino",
        //email: "gregorio@gregorio.com"
        //}
    //];   // DESTRUTURAÇÃO DO OBJETO



//-------------------CRIAR ROTA PARA PEGAR TODOS OS CLIENTES------------------------------//


app.get("/clientes", async(req, res) => {
    const [rows] = await pool.execute("SELECT * FROM clientes;")  //await e async ele tras os dados do database no thunder (conecxão com o banco)
    // console.log(rows); // [] percorre os dados no sql 


    if (rows.length === 0) {
        return res.json({message: "Nenhum dado encontrada!"})
    }
    res.json(rows)
    
})

//--------------------------------------------------//


//* especifica o ID//*
app.get("/:id", (req, res) => {
    const { id } = req.params;

    const getUserByID = users.find((user)=> user.id === id) //uma verificação para procurar um ID que esta na rota
    return console.log(getUserByID);
})


//--------------------------------------------------//



app.post("/clientes", async (req, res) => {
    const {nome, email, telefone, cidade, estado} = req.body; //variavel que DESTRUTUA O OBJETO
    //const data= req.body;  //usado antes de destruturar 

        if ( //um processo mais rapido e pratico
            nome === "" || // || => OR (ou esse é TRUE ou esse é TRUE)
            !email || // todos os codigos precisam estar vazios 
            !telefone || // todos os codigos precisam estar vazios 
            !cidade || // todos os codigos precisam estar vazios 
            !estado  // todos os codigos precisam estar vazios 

        ) {
            return res.json({message: "todos os campos são Obrigatorios"}); //mandar uma mensagem pro html 
        }



            //---------------------------------------------------------------//


        //MOSTRAR O EMAIL JA CADASTRADO E MOSTRAR APENAS O EMAIL

        const [[verifyEmail]] = await pool.execute( //para verificar o  email no banco
            "SELECT email FROM clientes WHERE email = ? ",
            [email] //pega as infomaçoes e tráz apenas o EMAIL
        );



        if (verifyEmail?.email === email) { // para vereficar um email ja cadastrado
            return res.json({
                message: "email ja cadastrado!" 
            });
        }


        //console.log(verifyEmail[0] [0]); // [0] pegar um unico elemento tipo o email



    const [row] = await pool.execute(
        "INSERT INTO clientes (nome, email, telefone, cidade, estado) VALUES (?, ?, ?, ?, ?);",
        [nome, email, telefone, cidade, estado], 
    );

    if (row.affectedRows === 0) {
        return res.json({
            menssage: "Não foi possivel realizar o cadastro",
        });
    }

console.log(row);

//---------------------------------------------------------------//



return res.json( // ULTIMA ESTRUÇÃO DO CODIGO  // RETURN (RETORNAR OQ FOI SOLICITADO E IGNORA O RESTO)
    {
        message: "Cadastro realizado com sucesso"  
    }
);
}); 



//METODO DE ATUALIZAÇÃO   //metodo PUT = atualizar dados
app.put("/clientes/:id", async (req, res) => {
    const id = Number (req.params.id); // number transformou em NUMERO (antes tava em string)
    const {nome, email, telefone, cidade, estado} = req.body;

        if ( //um processo mais rapido e pratico
            nome === "" || 
            !email ||
            !telefone ||
            !cidade || 
            !estado  );


//---------------------------------------------------------------//


            const [[verifyEmail]] = await pool.execute( //para verificar o  email no banco COM OUTRO USUARIO
            "SELECT email FROM clientes WHERE email = ? ",
            [email], //pega as infomaçoes e tráz apenas o EMAIL
        );



        if (verifyEmail?.email === email) { // para vereficar um email ja cadastrado COM OUTRO USUARIO
            return res.json({
                message: "email ja cadastrado com outro cliente!" 
            });
        }


//---------------------------------------------------------------//




    const [getCliente] = await pool.execute(
    "SELECT * FROM clientes WHERE id_cliente = ?; ",
    [id]
    );



    if (getCliente.length === 0) { //tamanho da lista (ARREY)
        return res.json({
            message: "Cliente não encontrado!"
    })
    }

    const[row] = await pool.execute( // verificação no banco de dados 
        `
        UPDATE clientes SET 
        nome = ?,
        email = ?,
        telefone = ?,
        cidade = ?,
        estado = ?
        WHERE id_cliente = ?;
        `, [ nome, email, telefone, cidade, estado, id ]
    );

console.log(row);

    return res.json({
        message: "Cliente atualizado com sucesso!"
    });
});





//-------------------ROTA PARA DELETAR-------------------------------//


app.delete("/clientes/:id", async (req, res) => { // ROTA NO THUNDER CLIENTE
    const id = Number (req.params.id);

    const [row] = await pool.execute(
        "DELETE FROM clientes WHERE id_cliente = ?", //tabela do sql
        [id],
    )

    return res.json({
        message: "Cliente deletado com sucesso!" //retorna o deletamento do cliente 
    });
});

// OBS: SE O CLIENTE TIVER CONECTADO NO BANCO DE DADOS ELE NÃOOOOOOOOO CONSEGUE DELETAR














//--------------------JANELA HOST DO THUNDER CLIENTE-----------------------------//

//abre uma host janela 4000/ digitar o localhost para ver oq foi executado
app.listen(4000, () => {
    console.log("servidor executando no http://localhost:4000")

})





