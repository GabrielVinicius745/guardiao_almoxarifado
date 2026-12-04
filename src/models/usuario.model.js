const usuarioSchema = new Mongoose.Schema(

    nome: {
        type: String,
        required: [true, "o nome é obrigatório"],
        minlength: [3, "O nome deve ter mais de 3 letras"],
    },

    email: {
        type: String,
        required: [true, "O email é obrigatório"],
    }

    senhaHash: {
        type: String,
        required: [true, "A senha é obrigatória"],
        select: false
    }



)

const Usuario = mongoose.model("Usuario", UsuarioSchema);
export default Usuario;