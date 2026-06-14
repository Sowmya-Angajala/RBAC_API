const router =
  require("express").Router();

const auth =
  require("../middleware/auth.middleware");

const role =
  require("../middleware/role.middleware");

const user =
  require("../controllers/user.controller");

router.get(
  "/profile",
  auth,
  user.profile
);

router.put(
  "/profile",
  auth,
  user.updateProfile
);

router.get(
  "/",
  auth,
  role("ADMIN"),
  user.getAllUsers
);

router.put(
  "/:id/role",
  auth,
  role("ADMIN"),
  user.changeRole
);

module.exports = router;