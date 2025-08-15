import User from "../models/users.model.js";

export const getUser = async(req, res, next) => {
    try {  
        const users = await User.find();

        res.status(200).json({
            success: true,
            data: {
                users
            }
        })
    } catch(err) {
        next(err);
    }
}

export const getUserDetail = async(req, res, next) => {
    try {  
        const { id } = req.params
        const user = await User.findById(id).select('-password');

        if (!user) {
            const error = new Error('User Not Found');
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            success: true,
            data: {
                user
            }
        })
    } catch(err) {
        next(err);
    }
}