class apiError extends Error{
    constructor(statusCode, message, errors=[], stack=''){
        super(message);
        this.statusCode = statusCode
        this.errors = errors

        //used to provide line where error occured
        if(stack){
            this.stack = stack
        }else{
            Error.captureStackTrace(this, this.constructor);
        }
    }
}

export {apiError}