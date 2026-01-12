import express from 'express';

let userRoutes = express.Router();

import isAuth from '../middleware/isAuth.js';
import { getCurrentUser } from '../controller/userController.js';
import adminAuth from '../middleware/adminAuth.js';
import { getAdmin } from '../controller/userController.js';

userRoutes.get("/getcurrentuser", isAuth, getCurrentUser);
userRoutes.get("/getadmin", adminAuth, getAdmin);

export default userRoutes;