const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const RefreshToken = require("../models/RefreshToken");

const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");

const {
  generateAccessToken,
  generateRefreshToken,
} = require("../utils/generateTokens");

exports.register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const exists = await User.findOne({ email });

  if (exists) {
    throw new AppError("User already exists", 400);
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await User.create({
    name,
    email,
    password: hashedPassword,
  });

  res.status(201).json({
    success: true,
    message: "User registered successfully",
  });
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

const user = await User.findOne({
  email,
}).select("+password");

  if (!user) {
    throw new AppError("Invalid credentials", 401);
  }

  const valid = await bcrypt.compare(
    password,
    user.password
  );

  if (!valid) {
    throw new AppError("Invalid credentials", 401);
  }

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  await RefreshToken.create({
    token: refreshToken,
    userId: user._id,
  });

  res.status(200).json({
    success: true,
    accessToken,
    refreshToken,
  });
});

exports.refreshToken = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    throw new AppError(
      "Refresh token is required",
      400
    );
  }

  const tokenExists =
    await RefreshToken.findOne({
      token: refreshToken,
    });

  if (!tokenExists) {
    throw new AppError(
      "Invalid refresh token",
      403
    );
  }

  const decoded = jwt.verify(
    refreshToken,
    process.env.REFRESH_TOKEN_SECRET
  );

  const user = await User.findById(
    decoded.id
  );

  if (!user) {
    throw new AppError(
      "User not found",
      404
    );
  }

  const accessToken =
    generateAccessToken(user);

  res.status(200).json({
    success: true,
    accessToken,
  });
});

exports.logout = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    throw new AppError(
      "Refresh token is required",
      400
    );
  }

  await RefreshToken.deleteOne({
    token: refreshToken,
  });

  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
});