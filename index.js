import express, { urlencoded } from "express";
import path from "path"
import userRoute from "./routes/user.js";
import blogRouter from "./routes/blog.js"
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import { checkForAuthenticationCookie } from "./middleswares/auth.js";
import Blog from "./models/blog.js"

const app = express();
const PORT = 8080;

mongoose
    .connect('mongodb://localhost:27017/blogify')
    .then(()=> console.log("MongoDB Connected"));

app.set('view engine' , 'ejs');
app.set('views' ,path.resolve("./views") );


app.use(express.json());
app.use(express.urlencoded({extended: false}));
app.use(cookieParser());
app.use(checkForAuthenticationCookie("token"))

//passing the user do the front end can access

//render the blogs on the home page
app.get('/' , async (req , res)=>{
    const allBlogs = await Blog.find({});
    res.render('home',{
        user: req.user,
        blogs: allBlogs
    })
})

app.use('/user' ,userRoute);
app.use('/blog' , blogRouter);
app.use(express.static(path.resolve('./public')))

app.listen(PORT , ()=>{
    console.log(`Server started at Port:${PORT}`)
})