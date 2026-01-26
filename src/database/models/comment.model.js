import { DataTypes,Model } from "sequelize";
import { sequelize } from "../connection.js";

export class Comment extends Model {}
Comment.init(
    {
        content:{
            type:DataTypes.TEXT,
            allowNull:false
    },
        postId:{
            type:DataTypes.INTEGER,
            allowNull:false,
            references:{
                model:'Posts',
                key:'id'
            }
    },
        userId:{
            type:DataTypes.INTEGER,
            allowNull:false,
            references:{
                model:'Users',
                key:'id'
            }
        },
    },{
        sequelize,
    },

)
export const commentModel = Comment;