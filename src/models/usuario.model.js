import Mongoose from "mongoose";

const usuarioSchema = new Mongoose.Schema(
    {
        nome: {
            type: String,
            required: [true, "o nome é obrigatório"],
            trim: true,
            minlength: [3, "O nome deve ter mais de 3 letras"],
        },

        email: {
            type: String,
            required: [true, "O email é obrigatório"],
            unique: true,
            trim: true,
            lowercase: true
        },

        senhaHash: {
            type: String,
            required: [true, "A senha é obrigatória"],
            // select: false
        }
    },
    {
        timestamps: true
    }
);

const Usuario = Mongoose.model("Usuario", usuarioSchema);
export default Usuario;