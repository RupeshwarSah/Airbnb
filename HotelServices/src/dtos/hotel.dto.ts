export type createHotelDTO = {
  id?: number;
  name: string;
  address: string;
  location: string;
  rating?: number;
  ratingCount?: number;
};

export type updateHotelDTO = {
  name?: string;
  address?: string;
  location?: string;
  rating?: number;
  ratingCount?: number;
};
