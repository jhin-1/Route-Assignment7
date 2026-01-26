// always use try catch for run from erorrs

import { Router } from "express";
import { create_comments ,update_comment, find_or_create_comment, all_posts} from "./comment.service.js";
const router = Router();


router.post("/create", async (req, res) => {
    try {
        const { comments } = req.body;
        if (!Array.isArray(comments) || comments.length === 0) {
            return res.status(400).json({ message: "Comments must nt empty" });
        }
        const result = await create_comments(comments);
        res.status(201).json({message: "Comments created successfully",comments: result});
    } catch (error) {
        res.status(400).json({message: "Error creating comments",error: error.message});
    }
});
    
router.put("/update/:id",async(req,res)=>{
    try{
        let {id_user,content} = req.body;
        let {id} = req.params;
        let comment = await update_comment(id,content,id_user);
        res.status(200).json({message:"Post updated successfully", comment});
    }catch(error){
        res.status(400).json({message:"Error updating post",error:error.message});
    }
})


router.post("/find-or-create", async (req, res) => {
    try {
        const { postId, userId, content } = req.body;

        const result = await find_or_create_comment(postId, userId, content);

        res.status(200).json({message: result.created? "Comment created successfully": "Comment already exists",comment: result.comment});
    } catch (error) {
        res.status(400).json({message: "Error processing comment",error: error.message});
    }
});


router.get("/all-posts", async (req, res) => {
    try{
        const allPosts =  await all_posts();
        res.status(200).json({ message: "Posts fetched successfully", posts: allPosts });
    }catch(error){
        res.status(404).json({message:"Error fetching posts",error:error.message});
    }
});



export default router;