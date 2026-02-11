import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import UserModel from '../models/user.model.js';
dotenv.config();


const generateAccessToken = async(userId) => {
    const token = await jwt.sign({id:userId},
    process.env.ACCESS_TOKEN_SECRET,
    {expiresIn: '15m'});

            const  updateAccessToken = await UserModel.updateOne(
        {_id: userId},
        {access_token: token}
    );
    return token;

}


export default generateAccessToken;