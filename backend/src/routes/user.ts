import express from "express";
import dotenv from 'dotenv';
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { UserModel } from "../db/db.js";
import { HttpStatusCode } from "../schemas/responses.js"
import { ForgotPassSchema, UserSigninSchema, UserSignupSchema, UserUpdateSchema } from "../schemas/user_schema.js";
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



router.put("/update", userAuth, async function (req: CustomRequest, res) {
    const { firstName, lastName, email, password } = UserUpdateSchema.parse(req.body);

    // The profile page leaves out the password when it isn't being changed
    const update = password
        ? { firstName, lastName, email, password: await bcrypt.hash(password, 10) }
        : { firstName, lastName, email };

    // An email already used by another account is a duplicate key error -> 409 from errorHandler
    const result = await UserModel.updateOne({ _id: req.userId }, update, { runValidators: true });
    if (result.matchedCount === 0) throw new AppError(HttpStatusCode.NotFound, "User not found");

    return res.status(HttpStatusCode.Ok).json({ message: "Updated your user details" });
});

router.patch("/forgotpass", userAuth, async function (req: CustomRequest, res) {
    const { email, password } = ForgotPassSchema.parse(req.body);
    const user = await UserModel.findOne({ _id : req.userId, email });
    if (!user) throw new AppError(HttpStatusCode.NotFound, "No user found with the provided email.");

    if (user._id.toString() !== req.userId)
        throw new AppError(HttpStatusCode.Forbidden, "You can only change your own password");

    await user.updateOne({ password: await bcrypt.hash(password, 10) });
    return res.status(HttpStatusCode.Ok).json({ message: "Updated your password" });
});

router.get("/get", userAuth, async function (req: CustomRequest, res) {
    // Never send the password hash to the browser
    const user = await UserModel.findById(req.userId).select("-password");
    if (!user) throw new AppError(HttpStatusCode.NotFound, "User not found");

    // Key stays "response": the profile page reads userdata.response.firstName etc.
    return res.status(HttpStatusCode.Ok).json({ response: user });
});

export default router;