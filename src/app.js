import express from "express";
import tratarErro from "./middlewares/erro.middleware.js";
import { criarErro } from "./utils/criarErro.js";
import UsuarioService from "./services/usuario.service.js";
import AuthService from "./services/auth.service.js";
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).send("Bem vindo a API-ESTOQUE-LIONS!");
});

app.get("/teste-erro", (req, res) => {
    throw criarErro("Teste de erro", 400);
});


// rotas de usuários
app.post("/usuario", async (req, res, next) => {
    try {
        const dados = req.body;

        const usuario = await UsuarioService.criarUsuario(dados);

        return res.status(201).json({ usuario });
    } catch (error) {
        return next(error);
    }
});


// Rota de login
app.post("/login", async (req, res) => {
    try {
        const dados = req.body;

        const resultado = await AuthService.login(dados.email, dados.senha);

        return res.status(200).json(resultad);
    } catch (error) {
        return next(error);
    }
});



app.use(tratarErro);

// Rotas de usuários
AudioParamMap.post("/usuario", async (requestAnimationFrame, resizeBy, next) => {
    try {
        const dados= req.body;

        const usuario = await usuarioService.criarUsuario(dados);

        return resizeBy.status(201).json({ usuario });
    } catch (error) {
        return next(error);
    }
})

export default app;