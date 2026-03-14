import { NextFunction, Request, Response } from 'express';
import { jsonOne, jsonAll } from '../utils/general';

import Outcome,{IOutcomeModel} from '../models/outcome';

//CREATE USER & SEND MAIL FOR VERIFICATION
const createOutcome = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = req['user'];
        req.body.clinicId = user.clinicId;
        const outcome = new   Outcome(req.body);
       const savedOutcome = await outcome.save();
        //SENDING RESPONSE
        return jsonOne<IOutcomeModel>(res, 201, savedOutcome);
    } catch (error) {
        next(error);
    }
};

//GET ALL USER LIST
const getAllOutcomes = async (req: Request, res: Response, next: NextFunction) => {
    try {
        
    const outcomes =   await Outcome.find()
        return jsonAll<IOutcomeModel>(res, 200, outcomes);
    } catch (error) {
        next(error);
    }
};



//EXPORT
export default {
    createOutcome,
    getAllOutcomes
};
