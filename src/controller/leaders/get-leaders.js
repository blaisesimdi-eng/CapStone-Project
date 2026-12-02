const leaders = require("../../models/leaders-models");

const getLeader = async (req, res) => {
 const {role} =req
  
  if(role != "admin"){
    return res.status(403).json({
      status:res.statusCode,
      message:"Sorry you are not allowed to acesss this route",
      data:null,
    })
  }
  let uni = await leaders
    .find()
    
    .lean()
    .exec();
  if (!uni) {
    return res.status(404).json({
      status: res.statusCode,
      message: "Leader not found",
      data: null,
    });
  }

  return res.status(200).json({
    status: res.statusCode,
    data: uni,
  });
};

const getOneLeader= async (req,res) =>{
  const id = req.params.id
  const {role}= req
  let leader
  if(role=="manager"){
    leader= await leaders.findById(id).populate({
      path: "institute",
      select: "institutionName institutionType",
    }).lean().exec()
  }else{
    leader=await leaders.findById(id).populate({
      path: "institute",
      select: "institutionName institutionType",
    }).lean()
  }
  if(!leader){
    return res.status(404).json({
      status:res.statusCode,
      message:"Leader not found",
      data:null
    })
  }
  return res.status(200).json({
    status:res.statusCode,
    message:"Leader found",
    data:leader,
  })
}
module.exports ={ getLeader, getOneLeader};
