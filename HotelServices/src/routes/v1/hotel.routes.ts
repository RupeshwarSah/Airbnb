import express from "express";
import { validateRequestBody } from "../../validators/index.js";
import {
  hotelSchema,
  updateHotelSchema,
} from "../../validators/hotel.validator.js";
import {
  createHotelHandler,
  // deleteHotelByIdHandler,
  getAllHotelHandler,
  getHotelByIdHandler,
  softDeleteHotelByIdHandler,
  updateHotelHandler,
} from "../../controllers/hotel.controller.js";

const router = express.Router();

router.post("/", validateRequestBody(hotelSchema), createHotelHandler);
router.get("/:id", getHotelByIdHandler);
router.get("/", getAllHotelHandler);
// router.delete("/:id", deleteHotelByIdHandler);
router.delete("/:id", softDeleteHotelByIdHandler);
router.patch(
  "/:id",
  validateRequestBody(updateHotelSchema),
  updateHotelHandler,
);

export default router;
