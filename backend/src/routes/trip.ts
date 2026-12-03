import express from "express";
import { ContentModel, TripModel } from "../db/db.js";
import { userAuth, type CustomRequest } from "../middleware/user_auth.js";
import { UserTripSchema } from "../schemas/trip_schema.js";
import { HttpStatusCode } from "../schemas/responses.js"
import { AppError } from "../utils/AppError.js";

const router = express.Router(); 

router.get("/public/:shareId", async function (req, res){
    const trip = await TripModel.findOne({ shareId: req.params.shareId, isPublic: true });
    if (!trip) throw new AppError(HttpStatusCode.NotFound, "No trip found");

    const contents = await ContentModel.find({ tripId: trip._id });
    return res.status(HttpStatusCode.Ok).json({ trip, contents });
});

router.use(userAuth);

router.post("/", async function (req: CustomRequest, res) {
    // userAuth has already rejected requests without a valid token, so req.userId is set
    const { destination, from_date, to_date, bannerURL, isPublic } = UserTripSchema.parse(req.body);

    if (await TripModel.exists({ userId: req.userId, destination }))
        throw new AppError(HttpStatusCode.Conflict, "Trip to this destination already exists");

    await TripModel.create({ userId: req.userId, destination, from_date, to_date, bannerURL, isPublic });
    return res.status(HttpStatusCode.Ok).json({ message: "Trip created", destination, userId: req.userId });
});

router.get("/all", async function (req:CustomRequest, res) {
    const trips = await TripModel.find({ userId : req.userId })
    return res.json({ trips })
});

router.get("/single/:tripId", async function (req: CustomRequest, res) {
    const trip = await TripModel.findOne({ userId: req.userId, _id: req.params.tripId });
    if (!trip) throw new AppError(HttpStatusCode.NotFound, "No trip found");

    return res.status(HttpStatusCode.Ok).json({ trip });
});

router.put("/edit/:id", async function (req: CustomRequest, res) {
    // Only validated trip fields are saved, never raw req.body (which could set userId, shareId...)
    const updates = UserTripSchema.partial().parse(req.body);

    // Keep updateOne: the pre("updateOne") hook in db.ts creates the shareId when a trip goes public.
    // runValidators makes the update obey the Mongoose schema too.
    const result = await TripModel.updateOne(
        { _id: req.params.id, userId: req.userId }, updates, { runValidators: true }
    );
    // matchedCount, not modifiedCount: saving without changes is fine, a missing trip is not
    if (result.matchedCount === 0) throw new AppError(HttpStatusCode.NotFound, "No trip found");

    const trip = await TripModel.findOne({ _id: req.params.id, userId: req.userId });
    return res.status(HttpStatusCode.Ok).json({ message: "Trip updated", trip });
});

router.delete("/delete/:id", async function (req: CustomRequest, res) {
    const deletedTrip = await TripModel.deleteOne({ _id: req.params.id, userId: req.userId });
    if (deletedTrip.deletedCount === 0) throw new AppError(HttpStatusCode.NotFound, "No trip found");

    // Remove the trip's content too, so it isn't left orphaned in the database
    await ContentModel.deleteMany({ tripId: req.params.id, userId: req.userId });
    return res.status(HttpStatusCode.Ok).json({ message: "Trip deleted", deletedTrip });
});

export default router;