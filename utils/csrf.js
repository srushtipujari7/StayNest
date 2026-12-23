const crypto=require("crypto");
const ExpressError=require("./ExpressError.js");

module.exports.generateCsrfToken=(req,res,next)=>{
    if(!req.session.csrfToken){
        req.session.csrfToken=crypto.randomBytes(32).toString("hex");
    }
    res.locals.csrfToken=req.session.csrfToken;
    next();
};

module.exports.verifyCsrfToken=(req,res,next)=>{
    const sessionToken=req.session.csrfToken;
    const submittedToken=req.get("X-CSRF-Token")||req.body?._csrf;
    if(typeof sessionToken!=="string"||typeof submittedToken!=="string"){
        return next(new ExpressError(403,"Invalid CSRF token!"));
    }
    const expected=Buffer.from(sessionToken);
    const received=Buffer.from(submittedToken);
    if(expected.length!==received.length||!crypto.timingSafeEqual(expected,received)){
        return next(new ExpressError(403,"Security token expired or invalid. Refresh the page and try again."));
    }
    if(req.body){
        delete req.body._csrf;
    }
    next();
};