import Users from "../models/user.model.js";

export const getAllUser = (req,res)=>{  
    return res.json(Users);
}