import { userModel } from "../../database/models/user.model.js";
import { postModel } from "../../database/models/post.model.js";
import { commentModel } from "../../database/models/comment.model.js";
import { sequelize } from "../../database/connection.js";

export const create_post = async(data)=>{
    let post = postModel.build(data);
    await post.save();
    return post;
}

export const delete_post = async (postId, userId) => {
    const post = await postModel.findOne({
        where: {
            id: postId,
            userId: userId
        }
    });

    if (!post) {
        throw new Error("You are not authorized or post not found");
    }

    await post.destroy();
    return true;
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