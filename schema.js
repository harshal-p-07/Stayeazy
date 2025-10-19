const Joi=require("joi");

module.exports.listingSchema=Joi.objects({
    listing:Joi.object(
        
    )
});

module.exports.reviewSchema=Joi.objects({
    review:Joi.object({
        rating:Joi.number().required(),
        comment:Joi.string().require(),
    }).required(),

});