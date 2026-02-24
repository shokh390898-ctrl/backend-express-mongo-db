import { Router } from "express";
import fs from "fs";
import { registerController } from "../controllers/user.controller.js";
import { loginController } from "../controllers/user.controller.js";
import { getAllUsersController } from "../controllers/user.controller.js";

let router = new Router();
// router.get("/", (req, res) => {
//   res.json({ data: "useralr" });
// });

router.post("/register", registerController);
router.post("/login", loginController);
router.get("/all", getAllUsersController);
export default router;
