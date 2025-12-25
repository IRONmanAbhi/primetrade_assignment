import { AuthService } from "../services/auth.service.js";
import { registerSchema } from "../utils/validators.js";

export const register = async (req, res) => {
    registerSchema.parse(req.body);
    await AuthService.register(req.body);
    res.status(201).json({ message: "Registered" });
};

export const login = async (req, res) => {
    const token = await AuthService.login(req.body.email, req.body.password);
    res.cookie("token", token, { httpOnly: true, sameSite: "lax", secure: false });
    res.json({ message: "Logged in" });
};

export const me = async (req, res) => {
    res.json({
        id: req.user.id,
        role: req.user.role
    });
};


export const logout = (req, res) => {
    res.clearCookie("token", {
        sameSite: "lax",
        secure: false
    }).json({ message: "Logged out" });
};
