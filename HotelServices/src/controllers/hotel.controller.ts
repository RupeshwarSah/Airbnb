import type { Request, Response } from "express";
import {
  createHotelService,
  getHotelByIdService,
} from "../services/hotel.service.js";
import { createHotelDTO } from "../dtos/hotel.dto.js";
import { success } from "zod";
import { BadRequestError } from "../utils/errors/app.error.js";

export const createHotelHandler = async (req: Request, res: Response) => {
  const hotelData: createHotelDTO = req.body;
  const hotel = await createHotelService(hotelData);

  res.status(201).json({
    message: "Hotel Created Successfully",
    data: hotel,
    success: true,
  });
};

export const getHotelByIdHandler = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    throw new BadRequestError("Invalid hotel ID");
  }
  const hotel = await getHotelByIdService(id);
  res.status(201).json({
    data: hotel,
    success: true,
  });
};
