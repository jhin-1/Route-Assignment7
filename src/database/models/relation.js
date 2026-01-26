import{userModel} from './user.model.js';
import{postModel} from './post.model.js';
import{commentModel} from './comment.model.js';

userModel.hasMany(postModel,{
    foreignKey:'userId',
    onDelete:'CASCADE',
    onUpdate:'CASCADE'
})

userModel.hasMany(commentModel,{
    foreignKey:'userId',
    onDelete:'CASCADE',
    onUpdate:'CASCADE'
})

postModel.hasMany(commentModel,{
    foreignKey:'postId',
    onDelete:'CASCADE',
    onUpdate:'CASCADE'
})

postModel.belongsTo(userModel,{
    foreignKey:'userId',
    onDelete:'CASCADE',
    onUpdate:'CASCADE'
})

commentModel.belongsTo(userModel,{
    foreignKey:'userId',
    onDelete:'CASCADE',
    onUpdate:'CASCADE'
})
commentModel.belongsTo(postModel,{
    foreignKey:'postId',
    onDelete:'CASCADE',
    onUpdate:'CASCADE'
})