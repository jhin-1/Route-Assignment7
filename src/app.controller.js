import express, {json} from 'express';
import {connectToDatabase,syncModels} from './database/connection.js'
import userRouter from './modules/users/user.controller.js'
import postRouter from './modules/posts/post.controller.js'
import commentRouter from './modules/comments/comment.controller.js'
export const bootstrap = async () => { // function to start the server
    const app = express();
    const port = 3000;
    app.use(json());

    await connectToDatabase(); // function to connect to database
    await syncModels(); // function to sync models
    app.use("/users",userRouter); // user routes
    app.use("/posts",postRouter); // post routes
    app.use('/comments', commentRouter); // comment routes
    app.use((error,req,res,next)=>{ // error handling middleware
        res.status(500).json({message:" Internal Server Error", error});
    })
    app.listen(port,() => {
        console.log(`Server is running on port ${port}`);
    }
)};