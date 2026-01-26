import { userModel } from "../../database/models/user.model.js";
import { postModel } from "../../database/models/post.model.js";
import { commentModel } from "../../database/models/comment.model.js";
import { sequelize } from "../../database/connection.js";

export const create_comments = async (comments) => {
    const createdComments = await commentModel.bulkCreate(comments);
    return createdComments;
};

export const update_comment = async(comment_id,Content,userid)=>{
    const comment = await commentModel.findOne({where:{id:comment_id}});

    if(!comment){
        throw new Error("Comment not found");
    }
    if(comment.userId !== userid){
        throw new Error("You are not authorized to update this comment");
    }

    const updatedComment = await comment.update({content:Content});
    return updatedComment;

};

export const find_or_create_comment = async (postId, userId, content) => {
    const [comment, created] = await commentModel.findOrCreate({
        where: {
            postId,
            userId,
            content
        }
    });

    return {
        comment,
        created
    };
};

export const get_all_posts = async()=>{
  const posts = await postModel.findAll({
    attributes: ["id", "title"],
    include: [
        {
            model: userModel,
            attributes: ["id", "name"]
        },
        {
            model: commentModel,
            attributes: ["id", "content"]
        }
    ]
});
    return posts;
}

export const all_posts = async () => {
   const all_pasts = await postModel.findAll({
        attributes: [
        "id",
        "title",
        [sequelize.fn("COUNT", sequelize.col("Comments.id")), "commentsCount"]
    ],
        include: [
        {
            model: commentModel,
            attributes: []
        }
    ],
    group: ["Post.id"]
   })
    return all_pasts;
}; 