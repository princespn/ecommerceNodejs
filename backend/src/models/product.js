const mongoose = require("mongoose");
const URLSlugs = require("mongoose-url-slugs");
const { districts } = require("../middlewares/auth.middleware");

const { Schema } = mongoose;

const productSchema = new Schema(
  {
 
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 128,
    },

    brand: {
      type: Schema.Types.ObjectId,
      ref: "productbrand",
      required: true,
    },

    category: [
      {
        type: Schema.Types.ObjectId,
        ref: "category",
        required: true,
      },
    ],

   
    quantity: {
      type: Number,
      required: true,
      min: 0,
    },

    noOfSoldOut: {
      type: Number,
      default: 0,
      min: 0,
    },

    
    price: {
      type: Number,
      required: true,
      min: 0,
    },

    discountRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    finalPrice: {
      type: Number,
      min: 0,
    },

  
    model: {
      type: String,
      trim: true,
      maxlength: 128,
    },

    size: [{ type: String, trim: true }],
    color: [{ type: String, trim: true }],
    weight: [{ type: String, trim: true }],

    description: {
      type: String,
      required: true,
      maxlength: 2000,
    },

    highlights: {
      type: String,
      required: true,
      maxlength: 2000,
    },

    tags: [{ 
      type: String, //index: true
   }],

   
    images: [
      {
        type: Schema.Types.ObjectId,
        ref: "productimages",
      },
    ],

    videoURL: [
      {
        type: String,
        match: /^https?:\/\//,
      },
    ],


    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    totalRatingUsers: {
      type: Number,
      default: 0,
    },


    soldBy: {
      type: Schema.Types.ObjectId,
      ref: "admin",
      required: true,
    },

    remark: [
      {
        type: Schema.Types.ObjectId,
        ref: "remark",
      },
    ],

 
    status: {
      type: String,
      enum: ["draft", "verified", "rejected", "deleted"],
      default: "draft",
     // index: true,
    },

    isFeatured: {
      type: Boolean,
      default: false,
     // index: true,
    },

 
    viewsCount: {
      type: Number,
      default: 0,
    },

    trendingScore: {
      type: Number,
      default: 0,
    },

    
    slug: {
      type: String,
      unique: true,
      //index: true,
    },

    availableDistricts: [
      {
        type: String,
        enum: districts,
        required: true,
      },
    ],
  },
  { timestamps: true }
);


productSchema.pre("save", function (next) {
  const discount = (this.price * this.discountRate) / 100;
  this.finalPrice = Number((this.price - discount).toFixed(2));
  next();
});


productSchema.index({ category: 1 });
productSchema.index({ price: 1 });
productSchema.index({ viewsCount: -1 });
productSchema.index({ trendingScore: -1 });


productSchema.plugin(URLSlugs("name", { field: "slug", update: true }));

module.exports = mongoose.model("product", productSchema);
