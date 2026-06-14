const User = require("../models/User");
const asyncHandler=require("../utils/asyncHandler");

exports.profile = asyncHandler(async (req, res) => {
  const user = await User.findById(
    req.user.id
  ).select("-password");

  res.status(200).json({
    success: true,
    data: user,
  });
});

exports.updateProfile = async (
  req,
  res
) => {
  const user = await User.findByIdAndUpdate(
    req.user.id,
    req.body,
    {
      new: true,
    }
  );

  res.json(user);
};

exports.getAllUsers = asyncHandler(
  async (req, res) => {
    const users = await User.find().select(
      "-password"
    );

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  }
);
exports.changeRole = async (
  req,
  res
) => {
 const user =
  await User.findByIdAndUpdate(
    req.params.id,
    { role: req.body.role },
    {
      new: true,
    }
  ).select("-password");

res.status(200).json({
  success: true,
  data: user,
});
};