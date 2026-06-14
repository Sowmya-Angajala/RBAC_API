const router =
  require("express").Router();

const auth =
  require("../middleware/auth.middleware");

const role =
  require("../middleware/role.middleware");

const project =
  require("../controllers/project.controller");

router.get(
  "/",
  auth,
  project.getProjects
);

router.post(
  "/",
  auth,
  role("MANAGER", "ADMIN"),
  project.createProject
);

router.put(
  "/:id",
  auth,
  project.updateProject
);

router.delete(
  "/:id",
  auth,
  role("ADMIN"),
  project.deleteProject
);

module.exports = router;