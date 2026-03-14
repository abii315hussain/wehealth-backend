import { Router } from 'express';
import { outcomeController } from '../../controllers';
import auth from '../../middlewares/authMiddleware';
import { authorization } from '../../validators/authValidator';
import validate from '../../middlewares/validationMiddleware';

//ROLE ROUTES//
const _router: Router = Router({
    mergeParams: true,
});

//ROLE LIST
_router.route('/').post(validate([
    authorization(),

]), auth, outcomeController.createOutcome);
_router.route('/').get(validate([
    authorization(),

]), auth, outcomeController.getAllOutcomes);

export const router = _router;
