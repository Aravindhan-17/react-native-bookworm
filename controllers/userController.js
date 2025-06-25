const User = require("../models/userModel");
const generateToken = require("../util/generateToken");

const registerController = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ message: "Invalid fields" });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "Weak password" });
        }

        if (username.length < 3) {
            return res
                .status(400)
                .json({ message: "Username must be at least 3 characters long" });
        }

        const isExistUser = await User.findOne({
            $or: [{ email }, { username }],
        });

        if (isExistUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        function getRandomHexColor() {
            return Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
        }

        const bgColor = getRandomHexColor();
        const avatarUrl = `https://ui-avatars.com/api/?background=${bgColor}&color=fff&name=${username}`;

        const newUser = new User({
            username,
            email,
            password,
            profileImage: avatarUrl,
            // profileImage: `https://avatar.iran.liara.run/username?username=${username}`,
        });

        await newUser.save();

        const token = generateToken(newUser._id);

        res.status(201).json({
            user: {
                id: newUser._id,
                username: newUser.username,
                email: newUser.email,
                profileImage: newUser.profileImage,
            },
            message: "User created successfully.",
            token,
        });
    } catch (error) {
        console.error("Error:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};


const loginController = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email) {
            return res.status(400).json({ message: "email are required" })
        }

        if (!password) {
            return res.status(400).json({ message: "password are required" })
        }

        const existingUser = await User.findOne({ email })

        if (!existingUser) {
            return res.status(400).json({ message: "Invalid credentials" })
        }

        const isPasswordCorrect = await existingUser.comparePassword(password)

        if (!isPasswordCorrect) {
            return res.status(400).json({ message: "Invalid credentials" })
        }

        const token = generateToken(existingUser?._id)

        res.status(200).json({
            user: {
                id: existingUser._id,
                username: existingUser.username,
                email: existingUser.email,
                profileImage: existingUser.profileImage,
            },
            message: "Login successfully.",
            token,
        });

    } catch (error) {
        console.error("Error:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};

module.exports = {
    registerController,
    loginController,
};
