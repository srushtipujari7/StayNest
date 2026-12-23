require("dotenv").config();
const mongoose=require("mongoose");
const initData=require("./data.js");
const Listing=require("../models/listing.js");
const Review=require("../models/review.js");
const User=require("../models/user.js");
const oldIds=Array.from({length:29},(_,i)=>"6b293d9ecb8d87eca320"+(0xe9f7+i).toString(16));
const reviewIds=[
    "6b28f7a7c456c21fb693833d",
    "6b28f7b0c456c21fb693833e",
    "6b28f7ddc456c21fb693833f",
    "6b2909f10445ffe0fe555c40",
    "6b29639d5f18b0122c247c49",
    "6b2a66dab824c5baa7c3730c"
];
const preserveIds=[
    "6b2a6416acaea2afb93a6696",
    "6b2a6aa01a0af103ae36f50b",
    "6b2a73bb28c850d653942b7f",
    "6b2a7bc51ce839d0047782ff"
];
async function initDB(){
    try{
        if(!process.env.MONGO_URL)throw new Error("MONGO_URL missing");
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Database connected");
        const total=await Listing.countDocuments();
        const old=await Listing.find({_id:{$in:oldIds}}).lean();
        const preserved=await Listing.find({_id:{$in:preserveIds}}).lean();
        const reviews=await Review.find().lean();
        const owner=await User.findOne({username:"test"});
        if(!owner)throw new Error("Seed owner not found");
        if(total!==33||old.length!==29||preserved.length!==4)throw new Error("Unexpected listing state. Replacement stopped.");
        if(await User.countDocuments()!==4)throw new Error("Unexpected user count");
        if(reviews.length!==7||!reviewIds.every(id=>reviews.some(r=>String(r._id)===id))||!reviews.some(r=>String(r._id)==="6b2a79d6a73a92a6323d1bec"))throw new Error("Unexpected review state");
        const oldRefs=old.flatMap(p=>p.reviews||[]).map(String).sort();
        const expectedRefs=reviewIds.slice(4).sort();
        const keptRefs=preserved.flatMap(p=>p.reviews||[]).map(String);
        if(JSON.stringify(oldRefs)!==JSON.stringify(expectedRefs)||keptRefs.length!==1||keptRefs[0]!=="6b2a79d6a73a92a6323d1bec")throw new Error("Review references changed");
        if(old.some(p=>p.image?.url?.includes("res.cloudinary.com")))throw new Error("Cloudinary listing detected");
        if(initData.data.length!==48)throw new Error("Expected 48 new properties");
        const newListings=initData.data.map(p=>new Listing({...p,owner:owner._id}));
        for(const p of newListings)await p.validate();
        console.log("All new listings validated");
        console.log("Old listings to delete:",old.length);
        console.log("Reviews to delete:",reviewIds.length);
        console.log("New listings to insert:",newListings.length);
        if(!process.argv.includes("--apply")){
            console.log("Preview completed. No database changes.");
            return;
        }
        try{
            await Listing.insertMany(newListings);
        }catch(err){
            await Listing.deleteMany({_id:{$in:newListings.map(p=>p._id)}});
            throw err;
        }
        const deleted=await Listing.deleteMany({_id:{$in:oldIds}});
        if(deleted.deletedCount!==29)throw new Error("Incomplete listing deletion. Check backup before retrying.");
        const removedReviews=await Review.deleteMany({_id:{$in:reviewIds}});
        console.log("Deleted old listings:",deleted.deletedCount);
        console.log("Deleted reviews:",removedReviews.deletedCount);
        console.log("Inserted new listings:",newListings.length);
        console.log("Total Listings:",await Listing.countDocuments());
        console.log("Total Users:",await User.countDocuments());
        console.log("Total Reviews:",await Review.countDocuments());
        console.log("Database replacement completed");
    }catch(err){
        console.error("Error:",err.message);
        process.exitCode=1;
    }finally{await mongoose.disconnect();}
}
initDB();