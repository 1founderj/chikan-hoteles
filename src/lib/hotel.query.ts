import { queryOptions } from '@tanstack/react-query';
import { readHotel, findRooms } from './hotel.functions';
export const hotelQuery = () => queryOptions({ queryKey: ['hotel'], queryFn: () => readHotel(), staleTime: 0 });
export const availabilityQuery = (arrival: string, departure: string, guests: number, country = 'PE') => queryOptions({ queryKey: ['availability', arrival, departure, guests, country], queryFn: () => findRooms({ data: { arrival, departure, guests, country } }), staleTime: 0 });
