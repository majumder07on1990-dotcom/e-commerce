const Product = require("../model/product")


exports.index = (req,res)=>{
    return res.json({"msg":"Hello world"})
}

exports.products = async(req,res)=>{

    var products = await Product.find()
    return res.json(products)
    
}


exports.add_products = async(req,res)=>{

const insert_product = await Product({
    "product_name":req.body.product_name,
    "product_description":req.body.product_description,
    "product_qty":req.body.product_qty,
    "image":req.body.image
})
insert_product.save()

return res.json({"msg":"Product successfully added"})

    
}