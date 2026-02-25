import { Router } from "express";
import { menuController } from "./menu.controller";

const router = Router();
router.post("/", menuController.createMenu);
router.get("/", menuController.getAllMenus);
router.get("/:id", menuController.getMenuById);
// router.put("/:id",menuController.updateMenu);
// router.delete("/:id",menuController.deleteMenu);

const menuRoutes = router;
export default menuRoutes;
