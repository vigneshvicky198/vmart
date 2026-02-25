import UserModel from '../models/user.model.js';
import bcryptjs from 'bcryptjs';
import  sendEmail from '../config/sendEmail.js'
import  verifyEmailTemplate  from  '../utils/verifyEmailTemplate.js'
import generateAccessToken from '../utils/generateAcessToken.js';
import generateRefreshToken from '../utils/generateRefreshToken.js';
import uploadImageClodinary from '../utils/uploadImageCloudinary.js';



export async function registerUserController(request, response) {
             
    try {
        const {name , email, password} = request.body;
        if(!name || !email || !password) {
            return response.status(400).json({
                message: "Name, email and password are required", 
                error: true, 
                success: false});
        }
                
        const  user = await UserModel.findOne({name});
        if(user) {
            return response.status(400).json({
                message: "User already exists", 
                error: true, 
                success: false});
        }
               
         const salt = await bcryptjs.genSalt();
         const hashedPassword = await bcryptjs.hash(password, salt);

         const payload = {
            name,
            email,
            password: hashedPassword
         };
                        
         const newUser = new UserModel(payload);
         const save = await newUser.save();

        
                         
         const verifyEmailUrl = `${process.env.FRONTEND_URL}/verify-email?code=${save?._id}`;

         const verifyEmail = await sendEmail({
            sendTo  : email,
            subject : "verift from Vmart",
            html   : verifyEmailTemplate({ 
                name,
                url : verifyEmailUrl
            })
                          
         })
              console.log("verify email info", verifyEmail);
            return response.json({
                message: "User registered successfully. Please check your email to verify your account.", 
                error: false, 
                success: true,
                data: save
            });
                   
    } catch (error) {
        return response.status(500).json({ 
            message: error.message || error, 
            error: true,    
            success: false});
    }   
                 
}


export async function verifyEmailController(request, response) {
    try { 
                    
        const {code} = request.query;
        const user = await UserModel.findOne({_id: code});
        if(!user) {
            return response.status(400).json({
                message: "Invalid verification code", 
                error: true, 
                success: false});
        }   
                 
        const updateUser = await UserModel.updateOne(
            {verify_email: true}
        );
        return response.json({
            message: "Email verified successfully", 
            error: false, 
            success: true
        });
    } catch (error) {
        return response.status(500).json({ 
            message: error.message || error, 
            error: true,    
            success: false});
    }
}
            
export async function loginController(request, response) {
    try {
         const { email, password} = request.body;
               
         if(!email || !password) {  
               
            return response.status(400).json({
                message: "Email and password are required", 
                error: true, 
                success: false});
         }
                  
         const user = await UserModel.findOne({email});
            if(!user) {     
                return response.status(400).json({
                    message: "User does not exist", 
                    error: true, 
                    success: false});
            }   
                   
            if(user.status !== 'active') {
                return response.status(400).json({
                    message: "User account is not active",
                    error: true, 
                    success: false});
            }
                    
            const checkpassword = await bcryptjs.compare(password, user.password);
                  `                                                                                                                                                                                                                                                                                                                                                 `
            if(!checkpassword) {
                return response.status(400).json({
                    message: "Invalid password", 
                    error: true, 
                    success: false});
            }

            const accesstoken = await generateAccessToken(user._id);
            const refreshtoken = await generateRefreshToken(user._id);

            const cookieOptions = {
                httpOnly: true,
                secure: true,
                sameSite: 'None',
            };

            response.cookie('access_Token', accesstoken,cookieOptions);
            response.cookie('refresh_Token', refreshtoken,cookieOptions);

            return response.json({
                message: "User logged in successfully", 
                error: false, 
                success: true,
                data: {
                    accesstoken,
                    refreshtoken
                }
            });
            


    } catch (error) {
        return response.status(500).json({ 
            message: error.message || error, 
            error: true,    
            success: false});
    }
}


export async function logoutController(request,response){
    try {
        const userid = request.userId //middleware

        const cookiesOption = {
            httpOnly : true,
            secure : true,
            sameSite : "None"
        }

        response.clearCookie("access_Token",cookiesOption)
        response.clearCookie("refresh_Token",cookiesOption)

        const removeRefreshToken = await UserModel.findByIdAndUpdate(userid,{
            refresh_token : "",
            access_token : ""
        })

        return response.json({
            message : "Logout successfully",
            error : false,
            success : true
        })
    } catch (error) {
        return response.status(500).json({
            message : error.message || error,
            error : true,
            success : false
        })
    }
}


export async  function uploadAvatar(request,response){
    try {
        const userId = request.userId // auth middlware
        const image = request.file  // multer middleware

        console.log("image file", image);

        const upload = await uploadImageClodinary(image)
        
        const updateUser = await UserModel.findByIdAndUpdate(userId,{
            avatar : upload.url
        })

        return response.json({
            message : "upload profile",
            success : true,
            error : false,
            data : {
                _id : userId,
                avatar : upload.url
            }
        })

    } catch (error) {
        return response.status(500).json({
            message : error.message || error,
            error : true,
            success : false
        })
    }
}

 