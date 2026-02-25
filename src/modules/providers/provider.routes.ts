import Router from "express";
import { providerController } from "./provider.controller";
const router = Router();

router.post("/", providerController.createProvider);
router.get("/", providerController.getAllProviders);
router.get("/:id", providerController.getProviderById);
// router.put("/:id", providerController.updateProvider);
// router.delete("/:id", providerController.deleteProvider);

const providerRoutes = router;
export default providerRoutes;
