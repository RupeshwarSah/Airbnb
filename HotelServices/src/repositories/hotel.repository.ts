import { logger } from "../config/logger.config.js";
import { Hotel } from "../db/models/hotel.js";
import { createHotelDTO } from "../dtos/hotel.dto.js";

export async function createHotel(hotelData: createHotelDTO) {
  const hotel = await Hotel.create(hotelData);
  return hotel;
}
