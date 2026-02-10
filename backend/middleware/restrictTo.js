// const restrictTo = (...roles)=>{
//     return (req,res,next)=>{
//        const userRole = req.user.role
//        if(!roles.includes(userRole)){
//         res.status(403).json({
//             message : "you don't have permission for this.forbidden"
//         })
//        }else{
//         next()
//        }
//     }

// }

// module.exports = restrictTo



const User = require("../model/userModel");

const restrictTo = (...roles) => {
  return async (req, res, next) => {
    try {
      const user = await User.findById(req.user.id);
      if (!user || !roles.includes(user.role)) {
        return res.status(403).json({
          message: "You don't have permission for this. Forbidden",
        });
      }
      next();
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  };
};

module.exports = restrictTo;
