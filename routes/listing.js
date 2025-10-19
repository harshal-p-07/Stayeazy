const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");

const Listing = require("../models/listing.js");
const Review = require("../models/review.js");

// ✅ Route-specific middlewares (if needed)
const validateListing = (req, res, next) => {
  // Add validation logic if needed
  next();
};



//index route
router.get("/",async(req,res)=>{
    const allListings=await Listing.find({});
    res.render("listings/index.ejs",{ allListings });

});

//Neww create
router.get("/new",(req,res)=>{
    res.render("listings/new.ejs");

});

//show route
router.get("/:id",
    wrapAsync(async(req,res)=>{
        let {id}=req.params;
        const list=await Listing.findById(id).populate("reviews");
        res.render("listings/show.ejs",{list});
    })    
);

//create routr
router.post("/",
    wrapAsync(async(req,res,next)=>{
   
        const newlist=new Listing(req.body.listing);
        await newlist.save();
        res.redirect("/listings");
    })   
);

//edit form
router.get("/:id/Edit",async(req,res)=>{
    let {id}=req.params;
    const list=await Listing.findById(id);
    res.render("listings/edit.ejs",{list});

});

module.exports=router;

//update route
