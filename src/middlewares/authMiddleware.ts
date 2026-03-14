import { Request, Response, NextFunction } from 'express';
import { validateToken } from '../utils';
import HttpError from '../utils/httpError';
import User from '../models/user';

const auth = async function (req: Request, res: Response, next: NextFunction) {
    try {
        const token = req.headers.authorization;
        const payload = validateToken(token);

        if (payload['tokenType'] !== 'access') {
            throw new HttpError({
                title: 'unauthorized',
                detail: 'Invalid Authorization header',
                code: 401,
            });
        }
        const user = await User.findById(payload['id']);
        console.log(payload);
        if (!user) {
            throw new HttpError({
                title: 'unauthorized',
                detail: 'User associated with this token no longer exists.',
                code: 401,
            });
        }
        req['user'] = user;
        req['tokenPayload'] = payload;
        next();
    } catch (e) {
        if (e.opts?.title === 'invalid_token') {
            next(
                new HttpError({
                    title: 'unauthorized',
                    detail: 'Invalid Authorization header',
                    code: 401,
                })
            );
        } else {
            next(e);
        }
    }
};

export default auth;
