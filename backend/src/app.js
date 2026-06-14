const express = require("express");
const cors = require("cors");

const app = express();
const errorHandler =require("./middleware/error.middleware")

app.use(cors());
app.use(express.json());

app.use(
  "/api/auth",
  require("./routes/auth.routes")
);

app.use(
  "/api/users",
  require("./routes/user.routes")
);

app.use(
  "/api/projects",
  require("./routes/project.routes")
);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "RBAC API is running successfully",
    version: "1.0.0"
  });
});

app.use(errorHandler)

module.exports = app;