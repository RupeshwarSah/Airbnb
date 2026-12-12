import { createHotelDTO } from "../dtos/hotel.dto.js";
import { createHotel } from "../repositories/hotel.repository.js";

export const createHotelService = async (hotelData: createHotelDTO) => {
  // Business logic goes here....
  const hotel = await createHotel(hotelData);
  return hotel;
};
