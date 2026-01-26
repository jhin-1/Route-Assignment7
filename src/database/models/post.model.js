import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../connection.js';
export class Post extends Model {}
Post.init(
  {
    title: DataTypes.STRING,
    content: DataTypes.TEXT,
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references:{
        model:'Users',
        key:'id'
      }
    },
  },
  {
    sequelize,
    paranoid: true,
  },
);
export const postModel = Post;