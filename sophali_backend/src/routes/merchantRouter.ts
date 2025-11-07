import express from "express";
import { merchantController } from "../platform/controller";
import multer from "multer";

const merchantRouter = express.Router();

const storage = multer.diskStorage({});
const upload = multer({ storage });

//auth
merchantRouter.post("/register", merchantController.signup.bind(merchantController));
merchantRouter.post("/login", merchantController.signin.bind(merchantController));
merchantRouter.post("/deleteAccount", merchantController.deleteAccountOnly.bind(merchantController));

//foodTruck
merchantRouter.post(
  "/truck/register",
  upload.fields([
      { name: "image", maxCount: 1 },
      { name: "truckImage", maxCount: 1 }
    ]),
    merchantController.registerTruck.bind(merchantController)
);

//variants
merchantRouter.post("/variants/getVariants", merchantController.getVariants.bind(merchantController));
merchantRouter.post("/variants/addType", merchantController.addVariantType.bind(merchantController));
merchantRouter.post("/variants/addElement", merchantController.addVariantElement.bind(merchantController));
merchantRouter.post("/variants/removeElement", merchantController.removeVariantElement.bind(merchantController));
merchantRouter.post("/variants/removeType", merchantController.removeVariantType.bind(merchantController));

//addOn
merchantRouter.post("/addOn/add", merchantController.addAddOn.bind(merchantController));
merchantRouter.post("/addOn/get", merchantController.getAddOn.bind(merchantController));
merchantRouter.post("/addOn/remove", merchantController.removeAddOn.bind(merchantController));

//category
merchantRouter.post("/addCategory", merchantController.addCategory.bind(merchantController));

//MainItem
merchantRouter.post("/mainItems/addMainItem", upload.single("image"), merchantController.addMainItem.bind(merchantController));
merchantRouter.post("/mainItems/getMainItems", merchantController.getMainItems.bind(merchantController));
merchantRouter.delete("/mainItems/deleteMainItem", merchantController.removeMainItem.bind(merchantController));

//Drink
merchantRouter.post("/drinks/addDrink", upload.single("image"), merchantController.addDrink.bind(merchantController));
merchantRouter.post("/drinks/getDrinks", merchantController.getDrinks.bind(merchantController));
merchantRouter.delete("/drinks/deleteDrink", merchantController.removeDrink.bind(merchantController));

//Side
merchantRouter.post("/sides/addSide", upload.single("image"), merchantController.addSide.bind(merchantController));
merchantRouter.post("/sides/getSides", merchantController.getSides.bind(merchantController));
merchantRouter.delete("/sides/deleteSide", merchantController.removeSide.bind(merchantController));

//Combo
merchantRouter.post("/combos/addCombo", upload.single("image"), merchantController.addCombo.bind(merchantController));
merchantRouter.post("/combos/getCombos", merchantController.getCombos.bind(merchantController));
merchantRouter.delete("/combos/deleteCombo", merchantController.removeCombo.bind(merchantController));

export default merchantRouter;
