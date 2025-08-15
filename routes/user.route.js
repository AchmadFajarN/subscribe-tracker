import { Router } from "express";
import { getUser, getUserDetail } from '../controller/user.controller.js';
import authorize from "../middleware/auth.middleware.js";

const userRouter = Router();

// path: /api/v1/user

userRouter.get('/', getUser);

userRouter.get('/:id', authorize, getUserDetail);

userRouter.post('/user', (req, res) => {
    res.send({
        title: 'POST user'
    });
});

userRouter.put('/:id', (req, res) => {
    res.send({
        title: 'PUT user'
    });
});

userRouter.delete('/:id', (req, res) => {
    res.send({
        title: 'DELETE all users'
    });
});

export default userRouter;
