import { userModel } from "../../database/models/user.model.js";
import { postModel } from "../../database/models/post.model.js";
import { commentModel } from "../../database/models/comment.model.js";
import sequelize  from "sequelize";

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

export const find_word_in_comments = async (word) => {
    const comments = await commentModel.findAndCountAll({
        where: {
            content: {
                [sequelize.Op.like]: `%${word}%`
            }
        }
    });
    return {comments: comments.rows, count: comments.count};
};