import env from '../../config/env.service.js';
import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize(env.database, env.user, env.password, {
  host: env.host,
  dialect: 'mysql'
});

//  Test the connection of database 
export const connectToDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');
    } catch (error) {
    console.error('Unable to connect to the database:', error);
    }
};


// Export the sequelize instance to be used in models
export const syncModels = async ()=>{
 try{
    const {userModel} = await import('./models/user.model.js');
    const {postModel} = await import('./models/post.model.js');
    const {commentModel} = await import('./models/comment.model.js');
    const {relation} = await import('./models/relation.js');
   await sequelize.sync({alter:false,force:false});
  }catch(error){
   console.error('Unable to sync models:', error);
  };
};