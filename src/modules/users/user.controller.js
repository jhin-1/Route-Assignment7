// always use try catch for run from erorrs

import { Router } from "express";
import { create_user ,upadte_user, get_user_by_email, getUserById} from "./users.service.js";
const router = Router();


router.post("/signup",async(req,res)=>{
    try{
        let {name,email,password} = req.body;
    let user = await create_user({name,email,password});
    res.status(201).json({message:"User created successfully",user:user});
    }catch(error){
        res.status(400).json({message:"Error creating user",error:error.message});
    }
})
    
router.patch("/update/:id",async(req,res)=>{
    try{
        let {id} = req.params;
        let {name,email,password} = req.body;
        let user = await upadte_user({name,email,password},id);
        res.status(200).json({message:"User updated successfully"});
    }catch(error){
        res.status(400).json({message:"Error updating user",error:error.message});
    }
})


router.get("/by-email/:email",async(req,res)=>{
    try{
        let {email} = req.params;
        let user = await get_user_by_email(email);
        res.status(200).json({message:"User fetched successfully",user:user});
    }catch(error){
        res.status(404).json({message:"Error fetching user by email",error:error.message});
    }
})


router.get("/user/:id", async (req, res) => {
    try{
        const { id } = req.params;
        const user =  await getUserById(id);
        res.status(200).json({ message: "User fetched successfully", user: user });
    }catch(error){
        res.status(404).json({message:"Error fetching user by ID",error:error.message});
    }
});



export default router;