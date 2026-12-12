import type { Request, Response } from "express";
import { createHotelService } from "../services/hotel.service.js";
import { createHotelDTO } from "../dtos/hotel.dto.js";

export const createHotelHandler = async (req: Request, res: Response) => {
  console.log("Before service:", res.headersSent);

  const hotelData: createHotelDTO = req.body;
  const hotel = await createHotelService(hotelData);

  console.log("After service:", res.headersSent);

  res.status(201).json({
    message: "Hotel Created Successfully",
    data: hotel,
    success: true,
  });
};
