const Joi = require('joi');


module.exports.listingSchema = Joi.object({
    listing : Joi.object({
        title : Joi.string().required(),
        description : Joi.string().required(),
        location : Joi.string().required().pattern(/^[a-zA-Z\s\-'.,]+$/).pattern(/[a-zA-Z]/).messages({
            'string.pattern.base': 'Location must contain only letters, spaces, hyphens, apostrophes, periods, and commas, and must have at least one letter'
        }),
        country : Joi.string().required().pattern(/^[a-zA-Z\s\-'.,]+$/).pattern(/[a-zA-Z]/).messages({
            'string.pattern.base': 'Country must contain only letters, spaces, hyphens, apostrophes, periods, and commas, and must have at least one letter'
        }),
        price : Joi.number().required().min(0),
        image : Joi.string().allow("", null),
    }).required(),
});

module.exports.reviewSchema = Joi.object({
    review: Joi.object({
        rating: Joi.number().required().min(1).max(5),
        comment: Joi.string().required(),
    }).required()
});