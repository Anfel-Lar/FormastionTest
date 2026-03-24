const productModel = require("../models/productModel")

const expProduct = ()=>{
    const products = productModel.find()

    return products.filter((e)=>products.price>100)
}

module.exports = expProduct