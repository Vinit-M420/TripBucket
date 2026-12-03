import express from "express";
import { TripModel, ContentModel } from "../db/db.js";
import { userAuth, type CustomRequest } from "../middleware/user_auth.js"
import { HttpStatusCode } from "../schemas/responses.js"
import { TripContentSchema } from "../schemas/content_schema.js";
import { AppError } from "../utils/AppError.js";

const router = express.Router(); 
router.use(userAuth);

router.post("/:tripId", async function (req: CustomRequest, res) {
    const userId = req.userId;
    const { tripId } = req.params;

    const tripExists = await TripModel.exists({ userId, _id: tripId });
    if (!tripExists) throw new AppError(HttpStatusCode.NotFound, "Trip not found");

    const parsedContent = TripContentSchema.safeParse(req.body);
    if (!parsedContent.success) throw new AppError(HttpStatusCode.BadRequest, "Incorrect format");

    const { type, title, value } = parsedContent.data;
    const content = await ContentModel.create({ userId, tripId, type, title, value });
    return res.status(HttpStatusCode.Ok).json({ message: "Content added to the trip", content });
});

router.put("/:tripId/edit/:contentId", async function (req: CustomRequest, res) {
    const userId = req.userId;
    const { tripId, contentId } = req.params;

    const parsedContent = TripContentSchema.partial().safeParse(req.body);
    if (!parsedContent.success) throw new AppError(HttpStatusCode.BadRequest, "Incorrect format");

    const content = await ContentModel.findOneAndUpdate(
        { _id: contentId, userId, tripId },
        parsedContent.data,
        { new: true, runValidators: true }
    );
    if (!content) throw new AppError(HttpStatusCode.NotFound, "Content not found");

    return res.status(HttpStatusCode.Ok).json({ message: "Trip Content updated", content });
});

router.delete("/:tripId/delete/:contentId", async function (req: CustomRequest, res) {
    const userId = req.userId;
    const { tripId, contentId } = req.params;

    const content = await ContentModel.findOneAndDelete({ userId, tripId, _id: contentId });
    if (!content) throw new AppError(HttpStatusCode.NotFound, "Content not found");

    return res.status(HttpStatusCode.Ok).json({
        message: "Trip Content is deleted successfully", deletedContent: content
    });
});

router.get("/:tripId/all", async function (req: CustomRequest, res) {
    const userId = req.userId;
    const { tripId } = req.params;

    // An empty list is a normal result, not an error: always 200 with an array
    const content = await ContentModel.find({ userId, tripId });
    return res.status(HttpStatusCode.Ok).json({ content });
});

router.get("/:tripId/:contentId", async function (req: CustomRequest, res) {
    const userId = req.userId;
    const { tripId, contentId } = req.params;

    const content = await ContentModel.findOne({ userId, tripId, _id: contentId });
    if (!content) throw new AppError(HttpStatusCode.NotFound, "Content not found");

    return res.status(HttpStatusCode.Ok).json({ content });
});

export default router;