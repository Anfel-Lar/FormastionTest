const mongoose = require("mongoose")

const productModel = mongoose.Schema(
    {
        id:String,
        price:Number
    }
)

module.exports = mongoose.model("Produvts",productModel)