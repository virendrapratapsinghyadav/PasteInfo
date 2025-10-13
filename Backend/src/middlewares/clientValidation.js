import Joi from 'joi';
import apiError from '../utils/apiError.js'
import apiResponse from '../utils/apiResponse.js'


const signUpValidation =(req, res, next)=>{
    const schema = Joi.object({
        name: Joi.string().min(3).max(100).required(),
        email: Joi.string().email().required(),
        password: Joi.string().min(5).max(100).required()
    })
    
    const {error} = schema.validate(req.body);

    if(error){
        throw new apiError(400, error.details.map(detail=>detail.message).join(', '));
    }
    next();
}


const loginValidation =(req, res, next)=>{
    const schema = Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().min(5).max(100).required()
    });

    const {error} = schema.validate(req.body);

    if(error){
        throw new apiError(400, error.details.map(detail=>detail.message).join(', '))
    }
    next();
} 

export {signUpValidation, loginValidation};