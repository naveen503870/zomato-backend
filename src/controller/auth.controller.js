const userModel = require('../model/user.model');
const foodPartnerModel = require('../model/foodpartner.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

async function registerUser(req, res) {
    const { fullname, email, password } = req.body;
    const iseUserAlreadyExists = await userModel.findOne({ email });

    if (iseUserAlreadyExists) {
        return res.status(400).json({
            message: 'User already exists'
        })
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await userModel.create({
        fullname,
        email,
        password: hashedPassword
    })

    const token = jwt.sign({
        id: user._id,
    }, "process.env.JWT_SECRET")
    res.cookie("token", token)

    res.status(201).json({
        message: 'User registered successfully',
        user: {
            _id: user._id,
            fullname: user.fullname,
            email: user.email
        }
    })
}

async function loginUser(req, res) {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });

    if (!user) {
        return res.status(400).json({
            message: 'Invalid email or password'
        })
    }
    const ispasswordMatch = await bcrypt.compare(password, user.password);

    if (!ispasswordMatch) {
        return res.status(400).json({
            message: 'Invalid email or password'
        })
    }
    const token = jwt.sign({
        id: user._id,
    }, process.env.JWT_SECRET)
    res.cookie("token", token)
    res.status(200).json({
        message: 'User logged in successfully',
        user: {
            _id: user._id,
            fullname: user.fullname,
            email: user.email
        },
        token: token
    })
}

async function logoutUser(req, res) {
    res.clearCookie("token");
    res.status(200).json({
        message: 'User logged out successfully'
    })
}

async function registerFoodPartner(req, res) {
    const { name, email, password } = req.body;
    const isAccountAlreadyExists = await foodPartnerModel.findOne({ email });

    if (isAccountAlreadyExists) {
        return res.status(400).json({
            message: 'Food partner already exists'
        })
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const foodPartner = await foodPartnerModel.create({
        name,
        email,
        password: hashedPassword
    })

    const token = jwt.sign({
        id: foodPartner._id,
    }, process.env.JWT_SECRET)
    res.cookie("token", token)
    res.status(201).json({
        message: 'Food partner registered successfully',
        foodPartner: {
            _id: foodPartner._id,
            name: foodPartner.name,
            email: foodPartner.email
        }
    })
}

async function loginFoodPartner(req, res) {
    const { email, password } = req.body;
    const foodPartner = await foodPartnerModel.findOne({ email });

    if (!foodPartner) {
        return res.status(400).json({
            message: 'Invalid email or password'
        })
    }
    const isPasswordMatch = await bcrypt.compare(password, foodPartner.password);

    if (!isPasswordMatch) {
        return res.status(400).json({
            message: 'Invalid email or password'
        })
    }
    const token = jwt.sign({
        id: foodPartner._id,
    }, process.env.JWT_SECRET)
    res.cookie("token", token)
    res.status(200).json({
        message: 'Food partner logged in successfully',
        foodPartner: {
            _id: foodPartner._id,
            name: foodPartner.name,
            email: foodPartner.email
        },
        token: token
    })
}

async function logoutFoodPartner(req, res) {
    res.clearCookie("token");
    res.status(200).json({
        message: 'Food partner logged out successfully'
    })
}

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    registerFoodPartner,
    loginFoodPartner,
    logoutFoodPartner
}