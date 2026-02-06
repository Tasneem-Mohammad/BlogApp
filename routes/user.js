import {Router} from "express";
import User from "../models/user.js";
import bcrypt from "bcrypt";
import { createTokenForUser } from "../services/authentication.js";


const router = Router();

router.get('/signin' , (req , res)=>{
    return res.render("signin");
})


router.get('/signup' , (req , res)=>{
    return res.render("signup");
})

router.post('/signup' , async (req , res)=>{
    const {fullName , email , password} = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({
        fullName,
        email,
        password : hashedPassword,
    });
    return res.redirect("/");
})

router.post('/signin' ,async (req , res)=>{
    const {email , password} = req.body;
    try{
        const user = await User.findOne({ email });

        if(!user) return res.render("signin", {error: "Invalid email or password",});

        const isMatch = await bcrypt.compare(password, user.password);

        if(!isMatch) return res.render("signin", {error: "Invalid email or password",});
        
        const token = createTokenForUser(user);

        return res.cookie("token" , token).redirect("/");
    }catch(error){
        return res.render("signin", {
            error: "Something went wrong. Try again.",
        })
    }    
})

router.get('/logout' , async (req , res)=>{
    res.clearCookie('token').redirect("/")
})
export default router;
