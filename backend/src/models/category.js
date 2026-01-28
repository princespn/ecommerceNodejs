const mongoose = require("mongoose");
const URLSlugs = require("mongoose-url-slugs");

const { Schema } = mongoose;

const categorySchema = new Schema(
  {
    systemName: {
      type: String,
      trim: true,
      required: true,
      maxlength: 32,
      unique: true,   // ✅ unique already creates index
    },

    displayName: {
      type: String,
      trim: true,
      required: true,
      maxlength: 64,
    },

    parent: {
      type: Schema.Types.ObjectId,
      ref: "category",
      default: null,
    },

    isDisabled: {
      type: Boolean,
      default: false,
    },

    slug: {
      type: String,
      unique: true,
    },
  },
  { timestamps: true }
);

categorySchema.index({ parent: 1 });
//categorySchema.index({ systemName: 1 });

categorySchema.plugin(URLSlugs("displayName", { field: "slug", update: true }));

module.exports = mongoose.model("category", categorySchema);
