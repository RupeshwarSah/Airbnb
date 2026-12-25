import z from "zod";

export const hotelSchema = z.object({
  name: z.string().min(1),
  address: z.string().min(1),
  location: z.string().min(1),
  rating: z.number().optional(),
  ratingCount: z.number().optional(),
});

export const updateHotelSchema = hotelSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update",
  });

// TypeScript's Partial<T> makes properties optional at compile time,
// while Zod's .partial() makes properties optional during runtime validation

// Zod's .refine() allows us to implement custom validation rules beyond its built-in validation methods.
