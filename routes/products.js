var express = require('express');
var router = express.Router();
let productModel = require('../schemas/products');

// 1. READ ALL: Lấy danh sách tất cả sản phẩm
router.get('/', async function(req, res, next) {
  try {
    let result = await productModel.find({});
    res.status(200).send(result);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

// 2. CREATE: Thêm một sản phẩm mới
router.post('/add', async function(req, res, next) {
  try {
    let newProduct = new productModel(req.body);
    await newProduct.save();
    res.status(201).send(newProduct);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// 3. UPDATE: Chỉnh sửa thông tin sản phẩm theo ID
router.put('/edit/:id', async function(req, res, next) {
  try {
    let result = await productModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).send(result);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// 4. DELETE: Xóa sản phẩm theo ID
router.delete('/delete/:id', async function(req, res, next) {
  try {
    await productModel.findByIdAndDelete(req.params.id);
    res.status(200).send({ message: "Xóa thành công sản phẩm: " + req.params.id });
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

module.exports = router;