import { validateToken } from "../services/authentication.js";

export  function checkForAuthenticationCookie(cookiename){
    return (req , res , next)=> {
        const tokenCookieValue = req.cookies[cookiename] 
        if(!tokenCookieValue){
            return next();
        }
        try{
            const userPayLoad = validateToken(tokenCookieValue);
            req.user = userPayLoad;
        }catch(error){}
        
       return next();

    }
}