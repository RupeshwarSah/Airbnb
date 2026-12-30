import { createHotelDTO, updateHotelDTO } from "../dtos/hotel.dto.js";
import {
  createHotel,
  // deleteHotelById,
  getAllHotels,
  getHotelById,
  softDeleteHotel,
  updateHotel,
} from "../repositories/hotel.repository.js";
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

export const getAllHotelsService = async () => {
  const hotels = await getAllHotels();
  if (!hotels) {
    throw new NotFoundError(`Hotels not found`);
  }
  return hotels;
};

export const softDeleteHotelByIdService = async (id: number) => {
  const affectedRows = await softDeleteHotel(id);
  if (affectedRows === 0) {
    throw new NotFoundError(`Hotel with id ${id} not found`);
  }
  return affectedRows;
};

// export const deleteHotelByIdService = async (id: number) => {
//   const deletedHotel = await deleteHotelById(id);
//   if (deletedHotel === 0) {
//     throw new NotFoundError(`Hotel with id ${id} not found`);
//   }
//   return deletedHotel;
// };

export const updateHotelService = async (
  id: number,
  updateData: updateHotelDTO,
) => {
  const updatedHotel = await updateHotel(id, updateData);
  if (!updatedHotel) {
    throw new NotFoundError(`Hotel with id ${id} not found`);
  }
  return updatedHotel;
};
