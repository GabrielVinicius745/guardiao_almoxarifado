import bcrypt from "bcrypt.js";

 export function hashPassword(password) {
    return bcrypt.hashSync(password, 10);
}

export function compareHashedPassword(password, hashPassword) {
    return bcrypt.compareSync(password, hashPassword);
}
