export interface Seat {
  letter: string;
  status: 'available' | 'unavailable' | 'selected' | 'standard';
}