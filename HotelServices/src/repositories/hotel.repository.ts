import { number } from "zod";
import { logger } from "../config/logger.config.js";
import { Hotel } from "../db/models/hotel.js";
import { createHotelDTO, updateHotelDTO } from "../dtos/hotel.dto.js";
import { NotFoundError } from "../utils/errors/app.error.js";

export async function createHotel(hotelData: createHotelDTO) {
  const hotel = await Hotel.create(hotelData);
  return hotel;
}

export async function getHotelById(id: number) {
  try {
    const hotel = await Hotel.findByPk(id);
    return hotel;
  } catch (error) {
    logger.error(`Failed to retrieve hotel with id ${id}`, { error });
    throw error;
  }
}

export async function getAllHotels() {
  try {
    const hotels = await Hotel.findAll();
    return hotels;
  } catch (error) {
    logger.error(`Failed to retrieve hotels`);
    throw error;
  }
}

export async function deleteHotelById(id: number) {
  try {
    const deletedHotel = await Hotel.destroy({
      where: { id },
    });
    return deletedHotel;
  } catch (error) {
    logger.error(`Failed to delete hotel with id ${id}`, { error });
    throw error;
  }
}

export async function updateHotel(id: number, updateData: updateHotelDTO) {
  await Hotel.update({ ...updateData }, { where: { id } });
  return getHotelById(id);
}
