import type { Request, Response } from "express";
import {
  createHotelService,
  // deleteHotelByIdService,
  getAllHotelsService,
  getHotelByIdService,
  softDeleteHotelByIdService,
  updateHotelService,
} from "../services/hotel.service.js";
import { createHotelDTO } from "../dtos/hotel.dto.js";
import { BadRequestError } from "../utils/errors/app.error.js";
import { StatusCodes } from "http-status-codes";

export const createHotelHandler = async (req: Request, res: Response) => {
  const hotelData: createHotelDTO = req.body;
  const hotel = await createHotelService(hotelData);

  res.status(StatusCodes.CREATED).json({
    message: "Hotel Created Successfully",
    data: hotel,
    success: true,
  });
};

const getHotelId = (req: Request) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    throw new BadRequestError("Invalid hotel ID");
  }
  return id;
};

export const getHotelByIdHandler = async (req: Request, res: Response) => {
  const id = getHotelId(req);
  const hotel = await getHotelByIdService(id);
  res.status(StatusCodes.OK).json({
    message: "Hotel found successfully",
    data: hotel,
    success: true,
  });
};

export const getAllHotelHandler = async (req: Request, res: Response) => {
  const hotels = await getAllHotelsService();
  res.status(StatusCodes.OK).json({
    message: "Hotels found successfully",
    data: hotels,
    success: true,
  });
};

// export const deleteHotelByIdHandler = async (req: Request, res: Response) => {
//   const id = Number(req.params.id);
//
//   if (!Number.isInteger(id) || id <= 0) {
//     throw new BadRequestError("Invalid hotel ID");
//   }
//
//   await deleteHotelByIdService(id);
//
//   res.status(StatusCodes.OK).json({
//     message: "Hotel deleted successfully",
//     success: true,
//   });
// };

export const softDeleteHotelByIdHandler = async (req: Request, res: Response) => {
  const id = getHotelId(req);
  await softDeleteHotelByIdService(id);

  res.status(StatusCodes.OK).json({
    message: "Hotel deleted successfully",
    success: true,
  });
};

export const updateHotelHandler = async (req: Request, res: Response) => {
  const id = getHotelId(req);
  const updatedHotel = await updateHotelService(id, req.body);
  res.status(StatusCodes.OK).json({
    message: "Hotel data updated successfully",
    data: updatedHotel,
    success: true,
  });
};
