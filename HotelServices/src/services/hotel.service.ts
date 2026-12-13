import { createHotelDTO } from "../dtos/hotel.dto.js";
import { createHotel, getHotelById } from "../repositories/hotel.repository.js";
import { NotFoundError } from "../utils/errors/app.error.js";

export const createHotelService = async (hotelData: createHotelDTO) => {
  // Business logic goes here....
  const hotel = await createHotel(hotelData);
  return hotel;
};

export const getHotelByIdService = async (id: number) => {
  const hotel = await getHotelById(id);
  if (!hotel) {
    throw new NotFoundError(`Hotel with id ${id} not found`);
  }
  return hotel;
};
