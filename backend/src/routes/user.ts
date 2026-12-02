import express from "express";
import dotenv from 'dotenv';
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { UserModel } from "../db/db.js";
import { HttpStatusCode } from "../schemas/responses.js"
import { ForgotPassSchema, UserSigninSchema, UserSignupSchema } from "../schemas/user_schema.js";
import { userAuth, type CustomRequest } from "../middleware/user_auth.js"
dotenv.config();

const router = express.Router(); 
router.use(express.json());

router.post("/signup",  async function (req, res) {

    const { firstName, lastName, email, password } = req.body;
    
    const user = await UserModel.findOne({ email: email })
    if (user){
        return res.status(HttpStatusCode.Forbidden).json({
            message:"You are already signed up"
        })
    }

    const parsedDataWithSuccess = UserSignupSchema.safeParse(req.body);

    if (!parsedDataWithSuccess.success){
        return res.status(HttpStatusCode.BadRequest).json({
            message: "Email or Password has incorrect format",
            errors: parsedDataWithSuccess.error,
        });
    }

    try{
        const hashedPass = await bcrypt.hash(password, 10);
        await UserModel.create({
            firstName: firstName,
            lastName: lastName,
            email: email,
            password: hashedPass
        });
        return res.status(HttpStatusCode.Ok).json({
            message:"User created Successfully"
        })
    } catch(err){
        return res.status(HttpStatusCode.Forbidden).json( {
            message: "Error in signing up the user",
            error: err
        } )
    }  
});


router.post("/login",  async function (req, res) {
    const parsed = UserSigninSchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(HttpStatusCode.Forbidden).json({ 
            message: "Incorrect format" 
        });
    }

    const { email, password } = parsed.data;

    const user = await UserModel.findOne({ email: email })
    if (!user){
        return res.status(HttpStatusCode.Forbidden).json({
            message:"You are not signed up. Please sign up first"
        })     
    }

    try{
        const passMatch = await bcrypt.compare(password, user.password);
        if (!passMatch){
            return res.status(HttpStatusCode.InputError).json({ message: "Invalid email or password" });
        }
        else{
            const token = jwt.sign({
                id: user._id.toString( )} , 
                process.env.JWT_SECRET  || '', 
                { expiresIn: "7d" });
                
            return res.status(HttpStatusCode.Ok).json({ token: token })
        }
    } catch {
        return res.status(HttpStatusCode.ServerError).json({ 
            message: "Server error while signing in" });
    }
});


///
router.put("/update", userAuth, async function (req:CustomRequest, res) {
    const userId = req.userId;
    const { firstName, lastName, email, password } = req.body;
    
    const parsedDataWithSuccess = UserSignupSchema.safeParse(req.body);

    if (!parsedDataWithSuccess.success){
        return res.status(HttpStatusCode.BadRequest).json({
            message: "New Email or Password has incorrect format",
            errors: parsedDataWithSuccess.error,
        });
    }

    try{
        const hashedPass = await bcrypt.hash(password, 10);
         await UserModel.updateOne(
            { _id: userId },  // ADD: filter by userId
            { firstName, lastName, email, password: hashedPass } 
        );
        res.json({ message: "Updated your user details" })
    }
    catch {
        return res.status(HttpStatusCode.ServerError).json({
            message: "Error in updating the user's detail"
        })
    }
});

///
router.patch("/forgotpass", userAuth, async function (req, res) {
    const parsed = ForgotPassSchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(HttpStatusCode.Forbidden).json({ 
            message: "Incorrect format" 
        });
    }
    const { email, password } = req.body;

    const user = await UserModel.findOne({ email });
    if (!user) {
        return res.status(HttpStatusCode.Forbidden).json({
            message: "No user found with the provided email."
        });
    }

    try{
        const hashedPass = await bcrypt.hash(password, 10);
        await user.updateOne({ password: hashedPass });
        res.json({ message: "Updated your password" });
    } 
    catch {
        return res.status(HttpStatusCode.ServerError).json({
            message: "Error in updating the password"
        })
    }   
});

///
router.get("/get", userAuth, async function (req:CustomRequest, res) {
    const userId = req.userId;

    try{
        const response = await UserModel.findOne({ _id: userId });
        res.json({ response })
    }
    catch {
        return res.status(HttpStatusCode.ServerError).json({
            message: "Error in finding the user's detail"
        })
    }
});

export default router;