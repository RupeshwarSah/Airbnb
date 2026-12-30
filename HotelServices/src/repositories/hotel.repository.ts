import { logger } from "../config/logger.config.js";
import { Hotel } from "../db/models/hotel.js";
import { createHotelDTO, updateHotelDTO } from "../dtos/hotel.dto.js";

export async function createHotel(hotelData: createHotelDTO) {
  const hotel = await Hotel.create(hotelData);
  return hotel;
}

export async function getHotelById(id: number) {
  try {
    const hotel = await Hotel.findOne({ where: { id, deletedAt: null } });
    return hotel;
  } catch (error) {
    logger.error(`Failed to retrieve hotel with id ${id}`, { error });
    throw error;
  }
}

export async function getAllHotels() {
  try {
    const hotels = await Hotel.findAll({ where: { deletedAt: null } });
    return hotels;
  } catch (error) {
    logger.error(`Failed to retrieve hotels`);
    throw error;
  }
}

export async function softDeleteHotel(id: number) {
  try {
    const [affectedRows] = await Hotel.update(
      { deletedAt: new Date() },
      { where: { id, deletedAt: null } },
    );
    return affectedRows;
  } catch (error) {
    logger.error(`Failed to delete hotel with id ${id}`, { error });
    throw error;
  }
}

// export async function deleteHotelById(id: number) {
//   try {
//     const deletedHotel = await Hotel.destroy({
//       where: { id },
//     });
//     return deletedHotel;
//   } catch (error) {
//     logger.error(`Failed to delete hotel with id ${id}`, { error });
//     throw error;
//   }
// }

export async function updateHotel(id: number, updateData: updateHotelDTO) {
  await Hotel.update({ ...updateData }, { where: { id, deletedAt: null } });
  return getHotelById(id);
}
