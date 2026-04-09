import * as authService from '../services/authService.js';
import validator from '../middlewares/validator.js';

export const signUp = async (req, res) => {
    let { email, password } = req.body;
    if (email) email = email.trim().toLowerCase();

    const { error } = validator.signUpSchema.validate({ email, password });
    if (error) {
        return res.status(400).json({ success: false, message: error.details[0].message });
    }

    try {
        const result = await authService.signUpService(email, password);
        res.status(201).json(result);
    } catch (error) {
        res.status(error.message === "Email already exists" ? 409 : 400).json({ success: false, message: error.message });
    }
};

export const signIn = async (req, res) => {
    const { email, password } = req.body;

    const { error } = validator.signInSchema.validate({ email, password });
    if (error) {
        return res.status(400).json({ success: false, message: error.details[0].message });
    }

    try {
        const result = await authService.signInService(email, password);
        res.cookie('Authorization', 'Bearer ' + result.token, {
            expires: new Date(Date.now() + 8 * 3600000),
            httpOnly: process.env.NODE_ENV === 'production',
            secure: process.env.NODE_ENV === 'production',
        }).json(result);
    } catch (error) {
        res.status(401).json({ success: false, message: error.message });
    }
};

export const signOut = async (req, res) => {
    res.status(200).clearCookie('Authorization').json({ success: true, message: "Sign-out successful" });
};

export const verifyCode = async (req, res) => {
    let { email, providedCode } = req.body;
    if (email) email = email.trim().toLowerCase();

    const { error } = validator.acceptCodeSchema.validate({ email, providedCode });
    if (error) {
        return res.status(400).json({ success: false, message: error.details[0].message });
    }

    try {
        const result = await authService.verifyCodeService(email, providedCode);
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

export const resendCode = async (req, res) => {
    let { email } = req.body;
    if (email) email = email.trim().toLowerCase();

    try {
        const result = await authService.resendVerificationEmailService(email);
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

export const changePassword = async (req, res) => {
    const { UserId, verfied } = req.user;
    const { oldPassword, newPassword } = req.body;

    const { error } = validator.changePasswordSchema.validate({ oldPassword, newPassword });
    if (error) {
        return res.status(400).json({ success: false, message: error.details[0].message });
    }

    if (!verfied) {
        return res.status(403).json({ success: false, message: "User not verified" });
    }

    try {
        const result = await authService.changePasswordService(UserId, oldPassword, newPassword);
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};
