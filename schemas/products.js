let mongoose = require('mongoose');
let productSchema = new mongoose.Schema({
    title: {
        type: String,
        unique: [true, "title khong duoc trung"],
        required: [true, "title khong duoc rong"],
        trim: true // Tự động xóa khoảng trắng thừa ở 2 đầu
    },
    slug: {
        type: String,
        unique: [true, "slug khong duoc trung"],
        required: [true, "slug khong duoc rong"],
        lowercase: true // Luôn lưu chữ thường cho đẹp URL
    },
    price: {
        type: Number,
        default: 0,
        min: [0, "gia khong duoc nho hon 0"],
    },
    description: {
        type: String,
        default: ""
    },
    images: {
        type: [String],
        default: ["https://i.imgur.com/ZANVnHE.jpeg"]
    },
    category: {
        type: mongoose.Schema.Types.ObjectId, // Dùng cách viết này chuẩn hơn
        ref: 'category',
        required: [true, "San pham phai thuoc mot danh muc"]
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
}, { 
    timestamps: true // Tự động thêm createdAt và updatedAt
});

module.exports = mongoose.model('product', productSchema);