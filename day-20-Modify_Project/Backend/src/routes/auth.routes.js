const {Router} = require("express")
const authController = require("../controllers/auth.controller")

const authMiddleware = require("../middlewares/auth.middleware")

const router = Router();

router.post("/register", authController.registerController);
router.post("/login", authController.loginUserController);

router.get("/logout", authController.logoutUserController);

router.get("/get-me", authMiddleware.authUser, authController.getMe)

module.exports = router;