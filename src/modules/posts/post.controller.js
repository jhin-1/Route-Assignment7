// always use try catch for run from erorrs

import { Router } from "express";
import { create_post ,delete_post, get_all_posts, all_posts} from "./post.service.js";
const router = Router();


router.post("/create",async(req,res)=>{
    try{
        let {title,content,userId} = req.body;
        let post = await create_post({title,content,userId});
        res.status(201).json({message:"Post created successfully",post:post});
    }catch(error){
        res.status(400).json({message:"Error creating post",error:error.message});
    }
})
    
router.delete("/delete/:id",async(req,res)=>{
    try{
        let {id_user} = req.body;
        let {id} = req.params;
        let post = await delete_post(id,id_user);
        res.status(200).json({message:"Post deleted successfully", post});
    }catch(error){
        res.status(400).json({message:"Error deleting post",error:error.message});
    }
})


router.get("/details",async(req,res)=>{
    try{
        let post = await get_all_posts();
        res.status(200).json({message:"Posts  successfully",posts:post});
    }catch(error){
        res.status(404).json({message:"Error  posts",error:error.message});
    }
})


router.get("/all-posts", async (req, res) => {
    try{
        const allPosts =  await all_posts();
        res.status(200).json({ message: "Posts fetched successfully", posts: allPosts });
    }catch(error){
        res.status(404).json({message:"Error fetching posts",error:error.message});
    }
});



export default router;