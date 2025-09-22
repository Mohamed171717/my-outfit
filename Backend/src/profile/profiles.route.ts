
import { Router } from "express";
import profileService from "./profiles.service";
import profileValidation from "./profiles.validation";
import authService from "../auth/auth.service";

const profileRouter: Router = Router();

profileRouter.use( authService.protectedRoutes, authService.checkActive);

profileRouter.route('/')
    .get(profileService.setUserId, profileService.getProfile)
    .put(profileService.uploadImage, profileService.saveImage , profileValidation.updateOne, profileService.updateProfile)
    .delete(authService.allowedTo("user"), profileService.setUserId, profileValidation.deleteOne, profileService.deleteProfile);

profileRouter.put('/create-password', profileValidation.createPassword, profileService.createPassword);
profileRouter.put('/change-password', profileValidation.changePassword, profileService.changePassword);


export default profileRouter;

