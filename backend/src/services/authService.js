import User from '../models/User.js';
import TempUser from '../models/TempUser.js';
import hashing from '../utils/hashing.js';
import transport from '../middlewares/sendEmail.js';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;
const HMAC_VERIFICATION_SECRET = process.env.HMAC_VERIFICATION_SECRET;

export const signUpService = async (email, password) => {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        throw new Error("Email already exists");
    }

    const hashedPassword = await hashing.dohash(password, 10);
    const codeValue = Math.floor(100000 + Math.random() * 900000).toString();

    let info = await transport.sendMail({
        from: process.env.NODE_CODE_SENDING_EMAIL_ADDRESS,
        to: email,
        subject: "Verification Code",
        html: `<h1>Your verification code is: ${codeValue}</h1>`,
    });

    if (info.accepted && info.accepted.map(e => e.toLowerCase()).includes(email)) {
        const hashedCode = await hashing.hmacProcess(codeValue, HMAC_VERIFICATION_SECRET);
        await TempUser.findOneAndUpdate(
            { email },
            { 
                password: hashedPassword, 
                verificationCode: hashedCode, 
                verificationCodeValidation: Date.now() 
            },
            { upsert: true, new: true }
        );
        return { success: true, message: "Verification code sent to your email" };
    }
    throw new Error("Failed to send verification email");
};

export const signInService = async (email, password) => {
    const existingUser = await User.findOne({ email }).select("+password");
    if (!existingUser) {
        throw new Error("User does not exist");
    }

    const isPasswordValid = await hashing.doHashValidation(password, existingUser.password);
    if (!isPasswordValid) {
        throw new Error("Invalid password");
    }

    const token = jwt.sign({
        UserId: existingUser._id,
        email: existingUser.email,
        verfied: existingUser.verified,
    }, JWT_SECRET, { expiresIn: "8h" });

    return { success: true, token, user: { id: existingUser._id, email: existingUser.email } };
};

export const verifyCodeService = async (email, providedCode) => {
    const tempUser = await TempUser.findOne({ email });
    if (!tempUser) {
        throw new Error("No pending registration found");
    }

    if (Date.now() - tempUser.verificationCodeValidation > 5 * 60 * 1000) {
        throw new Error("Verification code has expired");
    }

    const hashedCodeValueResult = await hashing.hmacProcess(providedCode.toString(), HMAC_VERIFICATION_SECRET);
    if (hashedCodeValueResult === tempUser.verificationCode) {
        const newUser = new User({
            email: tempUser.email,
            password: tempUser.password,
            verified: true
        });
        await newUser.save();
        await TempUser.deleteOne({ email });
        return { success: true, message: "Account created and verified successfully" };
    }
    throw new Error("Invalid verification code");
};

export const resendVerificationEmailService = async (email) => {
    const existingUser = await User.findOne({ email });
    if (existingUser && existingUser.verified) {
        throw new Error("You are already verified");
    }

    const tempUser = await TempUser.findOne({ email });
    if (!tempUser) {
        throw new Error("No pending registration found");
    }

    const codeValue = Math.floor(100000 + Math.random() * 900000).toString();
    let info = await transport.sendMail({
        from: process.env.NODE_CODE_SENDING_EMAIL_ADDRESS,
        to: email,
        subject: "Verification Code",
        html: `<h1>Your verification code is: ${codeValue}</h1>`,
    });

    if (info.accepted && info.accepted.map(e => e.toLowerCase()).includes(email)) {
        const hashedCode = await hashing.hmacProcess(codeValue, HMAC_VERIFICATION_SECRET);
        tempUser.verificationCode = hashedCode;
        tempUser.verificationCodeValidation = Date.now();
        await tempUser.save();
        return { success: true, message: "Verification code sent to your email" };
    }
    throw new Error("Failed to send verification email");
};

export const changePasswordService = async (userId, oldPassword, newPassword) => {
    const existingUser = await User.findOne({ _id: userId }).select("+password");
    if (!existingUser) {
        throw new Error("User not found");
    }

    const result = await hashing.doHashValidation(oldPassword, existingUser.password);
    if (!result) {
        throw new Error("Invalid old password");
    }

    const hashedNewPassword = await hashing.dohash(newPassword, 10);
    existingUser.password = hashedNewPassword;
    await existingUser.save();
    return { success: true, message: "Password changed successfully" };
};
