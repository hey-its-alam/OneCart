import express from 'express';
 import {login,logout, registration , googleLogin} from '../controller/authController.js'; // ✅ "controller" (singular)
 import {adminLogin} from '../controller/authController.js';

const authRoutes = express.Router();

// registration logic here
authRoutes.post('/registration', registration);

// login logic here
authRoutes.post('/login', login);

// logout logic here
authRoutes.get('/logout', logout);

// googleLogin logic here
authRoutes.post('/googlelogin', googleLogin);

// Admin login logic here
authRoutes.post('/adminlogin', adminLogin);




export default authRoutes;  