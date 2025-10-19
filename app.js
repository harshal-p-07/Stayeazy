const express=require("express");
const app=express();
const mongoose=require("mongoose");
const Listing=require("./models/listing.js");
const path=require("path");
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");
const wrapAsync=require("./utils/wrapAsync.js");
const ExpressError=require("./utils/ExpressError.js");

const Review=require("./models/review.js");

const listings=require("./routes/listing.js");
const reviews=require("./routes/review.js");


main()
    .then(()=>{
        console.log("Connected to DB");
    })
    .catch((err) => {
        console.log(err);
    }); 

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/stayeazy');

}
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine('ejs',ejsMate);
app.use(express.static(path.join(__dirname,"/public")));

app.use("/listings",listings);
app.use("/listings/:id/reviews",reviews);


app.listen(8088,()=>{
    console.log("Server is listening to port");

});
app.get("/",(req,res)=>{
    res.send("You are on root folder");

});

app.get("/testListing",async(req,res)=>{
    let sampleListing=new Listing({
        title:"My new Villa",
        description:"By the beach",
        price:"20000",
        location:"Lonavala",
        country:"India",
    });
    await sampleListing.save();
    console.log(sampleListing);
    res.send("Sucessful");

});



//review


app.use((req,res,next) => {
    next(new ExpressError(404,"Page Not found!"));
});


app.use((err, req, res, next) => {
    const { statusCode = 500, message = "Something went wrong" } = err;
    res.status(statusCode).render("error.ejs", { message, statusCode });
});
