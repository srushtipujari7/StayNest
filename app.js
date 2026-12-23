require("dotenv").config();
const express=require("express");
const app=express();
const mongoose=require("mongoose");
const path=require("path");
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");
const session=require("express-session");
const flash=require("connect-flash");
const passport=require("passport");
const LocalStrategy=require("passport-local");
const helmet=require("helmet");
const {rateLimit}=require("express-rate-limit");
const {generateCsrfToken,verifyCsrfToken}=require("./utils/csrf.js");

const mongoStoreModule=require("connect-mongo");
const MongoStore=mongoStoreModule.MongoStore||mongoStoreModule.default||mongoStoreModule;

const User=require("./models/user.js");
const ExpressError=require("./utils/ExpressError.js");
const listingRouter=require("./routes/listing.js");
const reviewRouter=require("./routes/review.js");
const userRouter=require("./routes/user.js");

// Environment Configuration
const PORT=process.env.PORT||5000;
const MONGO_URL=process.env.MONGO_URL;
const SESSION_SECRET=process.env.SESSION_SECRET;
const isProduction=process.env.NODE_ENV==="production";

if(!MONGO_URL||!SESSION_SECRET){
    throw new Error("Missing required environment variables!");
}

// Express Configuration
app.disable("x-powered-by");
if(isProduction){
    app.set("trust proxy",1);
}

// EJS Configuration
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.engine("ejs",ejsMate);

// Security Headers
app.use(helmet({
    contentSecurityPolicy:false,
    crossOriginEmbedderPolicy:false,
    strictTransportSecurity:isProduction,
    referrerPolicy:{
        policy:"strict-origin-when-cross-origin"
    }
}));

// Application Middleware
app.use(express.urlencoded({extended:true,limit:"100kb"}));
app.use(express.json({limit:"100kb"}));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname,"public")));

// MongoDB Session Store
const store=MongoStore.create({
    mongoUrl:MONGO_URL,
    touchAfter:24*60*60
});

store.on("error",(err)=>{
    console.error("Session Store Error:",err.message);
});

// Session Configuration
const sessionOptions={
    store,
    name:"staynest.sid",
    secret:SESSION_SECRET,
    resave:false,
    saveUninitialized:false,
    cookie:{
        maxAge:7*24*60*60*1000,
        httpOnly:true,
        sameSite:"lax",
        secure:isProduction
    }
};

app.use(session(sessionOptions));
app.use(flash());

// Passport Configuration
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// Global Variables
app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.currUser=req.user;
    next();
});

// CSRF Protection
app.use(generateCsrfToken);
app.use((req,res,next)=>{
    if(["GET","HEAD","OPTIONS"].includes(req.method)){
        return next();
    }
    return verifyCsrfToken(req,res,next);
});

// Login Rate Limiter
const loginLimiter=rateLimit({
    windowMs:15*60*1000,
    limit:10,
    standardHeaders:"draft-8",
    legacyHeaders:false,
    skipSuccessfulRequests:false,
    handler:(req,res)=>{
        return res.status(429).render("error.ejs",{
            message:"Too many login attempts. Please try again after 15 minutes."
        });
    }
});

// Signup Rate Limiter
const signupLimiter=rateLimit({
    windowMs:60*60*1000,
    limit:5,
    standardHeaders:"draft-8",
    legacyHeaders:false,
    handler:(req,res)=>{
        return res.status(429).render("error.ejs",{
            message:"Too many signup attempts. Please try again after one hour."
        });
    }
});

app.post("/login",loginLimiter);
app.post("/signup",signupLimiter);

// Home Route
app.get("/",(req,res)=>{
    return res.redirect("/listings");
});

// Application Routes
app.use("/listings",listingRouter);
app.use("/listings/:id/reviews",reviewRouter);
app.use("/",userRouter);

// Page Not Found
app.use((req,res,next)=>{
    next(new ExpressError(404,"Page Not Found!"));
});

// Global Error Handler
app.use((err,req,res,next)=>{
    if(res.headersSent){
        return next(err);
    }
    let status=err.status||err.statusCode||500;
    let message=err.message||"Something went wrong!";
    if(err.name==="MulterError"){
        status=400;
        message=err.code==="LIMIT_FILE_SIZE"
            ?"Image size must be less than or equal to 5 MB!"
            :"Invalid file upload!";
    }
    if(err.name==="ValidationError"||err.name==="CastError"){
        status=400;
    }
    if(!Number.isInteger(status)||status<400||status>599){
        status=500;
    }
    if(status===404){
        console.warn("404:",req.path);
    }else if(isProduction){
        console.error("Application Error:",status,err.name);
    }else{
        console.error(err);
    }
    if(isProduction&&status>=500){
        message="Something went wrong!";
    }
    res.locals.currUser=res.locals.currUser||req.user||null;
    res.locals.success=res.locals.success||[];
    res.locals.error=res.locals.error||[];
    res.locals.csrfToken=res.locals.csrfToken||"";
    return res.status(status).render("error.ejs",{message});
});

// Database Connection and Server
async function startServer(){
    try{
        await mongoose.connect(MONGO_URL);
        console.log("Connected to MongoDB successfully!");
        app.listen(PORT,()=>{
            console.log(`StayNest server running on port ${PORT}`);
            console.log(`http://localhost:${PORT}`);
        });
    }catch(err){
        console.error("Server startup failed:",err.message);
        process.exit(1);
    }
}

startServer();