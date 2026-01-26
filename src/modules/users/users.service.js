import { userModel } from "../../database/models/user.model.js";

export const create_user = async(data)=>{
    let emailExists = await userModel.findOne({where:{email:data.email}});
    if(emailExists){
        throw new Error("Email already exists");
    }
    let  user = await userModel.create(data);
    return user;
}

export const upadte_user = async(data,id)=>{
    let user = await userModel.update(data,{where:{id:id}});
    if(user){
        throw new Error("User not found");
    }else{
        return user;
    }
}

export const get_user_by_email = async(email)=>{
    let user = await userModel.findOne({where:{email:email}});
    if (!user){
        throw new Error("User not found");
    }else{
        return user;
    }
}

export const getUserById = async (id) => {
  const user = await userModel.findByPk(id, {
    attributes: {
      exclude: ["role"],
    },
  });

  if (!user) {
    throw new Error("User not found");
  }

  return user;
};