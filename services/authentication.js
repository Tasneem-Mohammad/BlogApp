import jwt from "jsonwebtoken";
const secret = "$upermann@12345!@3z45"

export function createTokenForUser(user){
    const payload = {
        _id: user._id,
        email: user.email,
        profileImageURL: user.profileImageURL,
        role:user.role
    };

    const token = jwt.sign(payload , secret);
    return token;
}

export function validateToken(token){
    return jwt.verify(token , secret);
}