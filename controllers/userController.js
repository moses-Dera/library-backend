import User from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";

// Input validation helpers
const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

const sanitizeHtml = (str) => {
    return str.replace(/[&<>"']/g, (match) => {
        const escapeMap = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#x27;'
        };
        return escapeMap[match];
    });
};

//signup
const signup = async (req, res) => {
    try {


        const { firstName, lastName, email, password} = req.body;
        
        // Input validation
        if(!firstName || !lastName || !email || !password){
            return res.status(400).json({
                message:"all fields are required"
            })
        }
        
        if(!validateEmail(email)){
            return res.status(400).json({
                message:"invalid email format"
            })
        }
        
        if(password.length < 6){
            return res.status(400).json({
                message:"password must be at least 6 characters"
            })
        }

        let checkEmail = await User.findOne({email:email})

        if(checkEmail){
            return res.status(400).json({
                message:"email already exists"
            })
        }
        
        const hashedPassword = bcrypt.hashSync(password, 10);

        await User.create({ 
            firstName,
             lastName,
             email, 
             password: hashedPassword
             });

        let transporter = nodemailer.createTransport({
            host: 'smtp.gmail.com',
            port: 587, // use 587 for TLS
            secure: false, // true for 465, false for 587
            auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
            },

        })

        let emailText = `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <div style="background: linear-gradient(135deg, #3b82f6, #1e40af); padding: 30px; border-radius: 8px 8px 0 0; text-align: center;">
                <h1 style="color: white; margin: 0; font-size: 28px; font-weight: 600;">Welcome to Our Library</h1>
            </div>
            <div style="padding: 30px;">
                <p style="color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 20px;">Dear <strong>${sanitizeHtml(firstName)} ${sanitizeHtml(lastName)}</strong>,</p>
                <p style="color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 20px;">Thank you for signing up to our library. We are excited to have you as a member of our community.</p>
                
                <div style="background: #f8fafc; border-left: 4px solid #3b82f6; padding: 20px; margin: 25px 0; border-radius: 4px;">
                    <p style="color: #1e40af; font-weight: 600; margin-bottom: 15px; font-size: 16px;">Your Login Credentials:</p>
                    <div style="background: white; padding: 15px; border-radius: 6px; border: 1px solid #e5e7eb;">
                        <p style="margin: 8px 0; color: #374151;"><strong>Email:</strong> ${sanitizeHtml(email)}</p>
                        <p style="margin: 8px 0; color: #374151;"><strong>Password:</strong> [Password provided separately]</p>
                    </div>
                </div>
                
                <div style="background: #fef3c7; border: 1px solid #f59e0b; padding: 15px; border-radius: 6px; margin: 20px 0;">
                    <p style="color: #92400e; margin: 0; font-size: 14px;">⚠️ Please keep this information secure and do not share it with anyone.</p>
                </div>
                
                <p style="color: #374151; font-size: 16px; line-height: 1.6; margin-bottom: 20px;">If you have any questions or need assistance, please don't hesitate to contact us.</p>
                
                <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
                    <p style="color: #374151; margin-bottom: 5px;">Best regards,</p>
                    <p style="color: #1e40af; font-weight: 600; margin: 0;">The Library Team</p>
                </div>
            </div>
        </div>
        `

        await transporter.sendMail({
            from: `"No Reply" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: "Welcome to our library",
            html: emailText
        })

        res.status(201).json({ message: "User created successfully" });
    } catch (error) {
        console.error('Signup error:', error.message);
        res.status(500).json({ message: "Registration failed. Please try again." });
    }
};

//LOGIN

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if(!email || !password){
            return res.status(400).json({
                message:"all fields are required"
            })
        }
        
        if(!validateEmail(email)){
            return res.status(400).json({
                message:"invalid email format"
            })
        }
        const user = await User.findOne({ email: email });
        if (!user) {
            return res.status(400).json({
                message: "User does not exist"
            });
        }
        const isMatch = bcrypt.compareSync(password, user.password);
        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid credentials"
            });
        }
        const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY, { expiresIn: "1d" });
        
        res.cookie("token", token, { 
            httpOnly: true ,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            expires: new Date(Date.now() + 60 * 60 * 24 * 1000)
        });

        res.status(200).json({
            message: "User logged in successfully",
            token: token
        });
    } catch (error) {
        console.error('Login error:', error.message);
        res.status(500).json({ message: "Login failed. Please try again." });
    }
};

//allusers

const allUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json({
            message: "All users",
            users: users
        });
    } catch (error) {
        console.error('Get users error:', error.message);
        res.status(500).json({ message: "Failed to retrieve users." });
    }
};


//single user

const singleUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        res.status(200).json({
            message: "User found",
            user: user
        });
    } catch (error) {
        console.error('Get user error:', error.message);
        res.status(500).json({ message: "Failed to retrieve user." });
    }
};

//update user

const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { firstName, lastName, email, password, role} = req.body;
        
        const updateData = { firstName, lastName, role };
        if(email && validateEmail(email)) {
            updateData.email = email;
        }
        if(password && password.length >= 6) {
            updateData.password = bcrypt.hashSync(password, 10);
        }
        
        const user = await User.findByIdAndUpdate(id, updateData, { new: true });
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        res.status(200).json({
            message: "User updated successfully",
            user: user
        });
    } catch (error) {
        console.error('Update user error:', error.message);
        res.status(500).json({ message: "Failed to update user." });
    }
};

//Deleteuser

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByIdAndDelete(id);
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        res.status(200).json({
            message: "User deleted successfully",
            user: user
        });
    } catch (error) {
        console.error('Delete user error:', error.message);
        res.status(500).json({ message: "Failed to delete user." });
    }
};


export {
    signup,
    login,
    allUsers,
    singleUser,
    updateUser,
    deleteUser
}


