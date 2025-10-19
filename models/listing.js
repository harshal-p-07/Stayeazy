const mongoose=require("mongoose");
const Schema=mongoose.Schema;

const listingschema=new Schema({
    title:{
        type:String,
        required:true,
    },
    description:String,
    image:{
        url:{
            type:String,
            default:
                "https://unsplash.com/photos/cityscape-features-tall-buildings-and-an-iconic-clock-tower-RyCf_x0o7a0",
        },
        filename:String,
        
        //set: (v)=>
        //    v=== ""
        //      ?"https://unsplash.com/photos/beach-chairs-and-umbrella-by-the-ocean-at-sunset-CSPaeefTrlQ"
        //      : v,
    },
    price:Number,
    location:String,
    country:String,
    reviews:[
        {
            type:Schema.Types.ObjectId,
            ref:"Review",

        }
    ]
});

const Listing=mongoose.model("Listing",listingschema);
module.exports=Listing;