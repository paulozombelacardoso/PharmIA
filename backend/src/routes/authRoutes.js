import express from 'express';
import * as authController from '../controllers/authController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/signup', authController.signUp);
router.post('/signin', authController.signIn);
router.post('/verify', authController.verifyCode);
router.post('/resend-code', authController.resendCode);
router.post('/signout', authController.signOut);
router.post('/change-password', authMiddleware, authController.changePassword);

export default router;
