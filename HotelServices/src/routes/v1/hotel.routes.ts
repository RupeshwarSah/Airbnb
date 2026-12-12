import express from "express";
import { validateRequestBody } from "../../validators/index.js";
import { hotelSchema } from "../../validators/hotel.validator.js";
import { createHotelHandler } from "../../controllers/hotel.controller.js";

const router = express.Router();

router.post("/", validateRequestBody(hotelSchema), createHotelHandler);

export default router;
