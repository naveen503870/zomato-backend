const food = require('../model/food.model');
const storageService = require('../services/storage.service');
const { v4: uuid } = require('uuid');
const foodModel = require('../model/food.model');

async function createFood(req, res) {
    console.log(req.body);
    console.log(req.file);
    const fileUploadResult = await storageService.uploadFile(req.file.buffer, uuid());
    console.log(fileUploadResult);

    const newFood = await foodModel.create({
        name: req.body.name,
        description: req.body.description,
        video: fileUploadResult.url,
        foodPartner: req.foodPartner._id
    })

    res.status(201).json({message: 'Food created successfully', food: newFood});
}


async function getFoodIteams(req, res) {
    const foodIteams = await foodModel.find({});
    res.status(200).json({message: 'Food iteams fetched successfully', foodIteams});
}

module.exports = {
    createFood,
    getFoodIteams
}