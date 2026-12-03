import express from "express";
import dotenv from 'dotenv';
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { UserModel } from "../db/db.js";
import { HttpStatusCode } from "../schemas/responses.js"
import { ForgotPassSchema, UserSigninSchema, UserSignupSchema } from "../schemas/user_schema.js";
import { userAuth, type CustomRequest } from "../middleware/user_auth.js"
import { AppError } from "../utils/AppError.js";
dotenv.config();

const router = express.Router(); 
router.use(express.json());

router.post("/signup", async function (req, res) {
    // Throws a ZodError on bad input; errorHandler turns it into a 400
    const { firstName, lastName, email, password } = UserSignupSchema.parse(req.body);

    if (await UserModel.exists({ email }))
        throw new AppError(HttpStatusCode.Forbidden, "You are already signed up");

    const hashedPass = await bcrypt.hash(password, 10);
    await UserModel.create({ firstName, lastName, email, password: hashedPass });
    return res.status(HttpStatusCode.Ok).json({ message: "User created Successfully" });
});

router.post("/login",  async function (req, res) {
    // Throws a ZodError on bad input; errorHandler turns it into a 400
    const { email, password } = UserSigninSchema.parse(req.body);

    const user = await UserModel.findOne({ email });
    // Same status and message for unknown email and wrong password,
    // so the login form can't be used to check which emails have accounts
    if (!user) throw new AppError(HttpStatusCode.Unauthorized, "Invalid email or password");

    const passMatch = await bcrypt.compare(password, user.password);
    if (!passMatch) throw new AppError(HttpStatusCode.Unauthorized, "Invalid email or password");

    const token = jwt.sign({
        id: user._id.toString( )} , 
        process.env.JWT_SECRET  || '', 
        { expiresIn: "7d" });
        
    return res.status(HttpStatusCode.Ok).json({ token: token })
    
});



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