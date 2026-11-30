export type Vehicle = {
  id: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuel: string;
  featured?: boolean;
};

export type VehicleInput = Omit<Vehicle, 'id'>;
