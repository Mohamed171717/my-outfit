
import { Request, Response, NextFunction } from "express";
import asyncHandler from "express-async-handler";
import mongoose, { model } from "mongoose";
import ApiErrors from "./utilities/apiErrors";
import Features from "./utilities/features";
import sanitization from "./utilities/sanitization";


class RefactorService {

    getAll = <modelType>(model: mongoose.Model<any>, modelName?: string ) => asyncHandler( 
        async ( req: Request, res: Response, next: NextFunction ) => {
            let filterData: any = {};
            if( req.filterData ) filterData = req.filterData;
            if (req.query.category) {
                filterData.category = req.query.category; // Filter products by category
            }
            let documentCounts = await model.find(filterData).countDocuments();
            let features = new Features(model.find(filterData), req.query).filter().search(modelName!).sort().limitFields().pagination(documentCounts); 
            const { mongooseQuery, paginationResults} = features;
            let documents: any[] = await mongooseQuery;
            if( modelName === 'users') 
                documents = documents.map((document) => sanitization.User(document))
            
            res.status(200).json({ pagination: paginationResults, length: documents.length, data: documents });
        }
    );

    createOne = <modelType>(model: mongoose.Model<any> ) => asyncHandler( 
        async  ( req: Request, res: Response, next: NextFunction) => {
            const document: modelType = await model.create(req.body);
            res.status(201).json({ data: document})
        }
    );
    
    getOne = <modelType>(model: mongoose.Model<any>, modelName?: string, populationOptions?: string ) => asyncHandler( 
        async  ( req: Request, res: Response, next: NextFunction) => {
            let query: any = await model.findById(req.params.id);
            if(populationOptions) query = query.populate(populationOptions);
            let document: any = await query;
            if(!document) return next(new ApiErrors( `${req.__('not_found')}`, 404 ));
            if(modelName == "users") document = sanitization.User(document);
            res.status(200).json({ data: document })
        }
    );

    updateOne = <modelType>(model: mongoose.Model<any> ) => asyncHandler( 
        async  ( req: Request, res: Response, next: NextFunction) => {
            const document: modelType | null = await model.findOneAndUpdate({_id: req.params.id}, req.body, {new: true});
            if(!document) return next(new ApiErrors( `${req.__('not_found')}`, 404 ));
            res.status(200).json({ data: document})
        }
    );

    deleteOne = <modelType>(model: mongoose.Model<any> ) => asyncHandler( 
        async ( req: Request, res: Response, next: NextFunction) => {
            const document: modelType | null = await model.findOneAndDelete({_id: req.params.id});
            if(!document) return next(new ApiErrors( `${req.__('not_found')}`, 404 ));
            res.status(204).json()
        }
    );

    deleteUserAndReviews = <modelType>( userModel: mongoose.Model<any>, reviewModel: mongoose.Model<any> ) => asyncHandler(
        async (req: Request, res: Response, next: NextFunction) => {
            // Step 1: Delete the user
            const user: modelType | null = await userModel.findByIdAndDelete(req.params.id);
            if (!user) {
                return next(new ApiErrors(`${req.__('not_found')}`, 404));
            }
            // Step 2: Delete all reviews associated with the user
            await reviewModel.deleteMany({ user: req.params.id });
            res.status(204).json({ message: "User and all associated reviews deleted successfully" });
        }
    );

}

const refactorService = new RefactorService();
export default refactorService;
// or you can use export default new refactorService;