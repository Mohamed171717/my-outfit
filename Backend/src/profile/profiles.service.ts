import { Request, Response , NextFunction } from "express";
import asyncHandler from "express-async-handler";
import sharp from "sharp";
import bcrypt from "bcryptjs";
import usersSchema from "../users/users.schema";
import refactorService from "../refactor.service";
import ApiErrors from "../utilities/apiErrors";
import { Users } from "../users/users.interface";
import { uploadSingleFile } from "../middlewares/uploadFiles.middleware";
import createTokens from "../utilities/tokens";
import sanitization from "../utilities/sanitization";


class ProfileService {

    setUserId = ( req: Request, res: Response, next: NextFunction ) => {
        req.params.id = req.user?._id;
        next();
    }
    
    getProfile = refactorService.getOne<Users>(usersSchema, "users");

    updateProfile = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
        const user: Users | null = await usersSchema.findByIdAndUpdate(req.user._id, {
            name: req.body.name,
            image: req.body.image,
        }, {new: true});
        if (!user) return next(new ApiErrors(`${req.__('not_found')}`, 404));
        res.status(200).json({data: sanitization.User(user)});
    });

    deleteProfile = refactorService.deleteOne<Users>(usersSchema);

    createPassword = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
        const user: Users | null = await usersSchema.findOneAndUpdate({
            _id: req.user._id,
            hasPassword: false
        }, {password: await bcrypt.hash(req.body.password, 13), hasPassword: true}, {new: true});
        if (!user) return next(new ApiErrors(`${req.__('not_found')}`, 404));
        res.status(200).json({data: sanitization.User(user)});
    });

    changePassword = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
        const user: Users | null = await usersSchema.findByIdAndUpdate(req.user._id, {
            password: await bcrypt.hash(req.body.password, 13),
            passwordChangedAt: Date.now(),
        }, {new: true});
        if (!user) return next(new ApiErrors(`${req.__('not_found')}`, 404));
        const token = createTokens.accessToken(user?._id, user?.role!)
        res.status(200).json({token, data: sanitization.User(user)});
    });

    uploadImage = uploadSingleFile(['image'], 'image');

    saveImage = async (req: Request, res: Response, next: NextFunction) => {
        if (req.file) {
            const fileName: string = `user-${Date.now()}-image.webp`;
            await sharp(req.file.buffer)
                .resize(1200, 1200)
                .webp({quality: 95})
                .toFile(`uploads/images/users/${fileName}`);
            req.body.image = fileName;
        }
        next();
    }
    
}

const profileService = new ProfileService();
export default profileService;
// or you can use export default new CategoriesService;