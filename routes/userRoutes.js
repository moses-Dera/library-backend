import e from "express"
import {
    signup,
    login,
    allUsers,
    singleUser,
    updateUser,
    deleteUser
} from "../controllers/userController.js"
import authorize from "../middleware/authenticate.js";

const router = e.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/", authorize(["admin"]),allUsers);
router.get("/:id",authorize(["admin"]), singleUser);
router.put("/:id",authorize(["admin"]), updateUser);
router.delete("/:id",authorize(["admin"]), deleteUser);

export default router;