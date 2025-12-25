import bcrypt from "bcrypt";
import { User } from "../models/User.js";
import { signToken } from "../utils/jwt.js";

export const AuthService = {
    async register(data) {
        data.password = await bcrypt.hash(data.password, 10);
        return User.create(data);
    },

    async login(email, password) {
        const user = await User.findOne({ where: { email } });
        if (!user || !(await bcrypt.compare(password, user.password)))
            throw new Error("Invalid credentials");

        return signToken({ id: user.id, role: user.role });
    }
};
