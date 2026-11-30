import { createContext, PropsWithChildren, useContext, useState } from 'react';
import { initialVehicles } from './data';
import { Vehicle, VehicleInput } from './types';

type VehicleContextValue = {
  vehicles: Vehicle[];
  getVehicle: (id: string) => Vehicle | undefined;
  addVehicle: (item: VehicleInput) => void;
  updateVehicle: (id: string, item: VehicleInput) => void;
  deleteVehicle: (id: string) => void;
};

const VehicleContext = createContext<VehicleContextValue | undefined>(undefined);

export function VehicleProvider({ children }: PropsWithChildren) {
  const [vehicles, setVehicles] = useState<Vehicle[]>(initialVehicles);

  const getVehicle = (id: string) => {
    return vehicles.find((item) => item.id === id);
  };

  const addVehicle = (item: VehicleInput) => {
    const newVehicle: Vehicle = {
      ...item,
      id: Date.now().toString(),
    };
    setVehicles((list) => [newVehicle, ...list]);
  };

  const updateVehicle = (id: string, item: VehicleInput) => {
    setVehicles((list) =>
      list.map((v) => (v.id === id ? { ...item, id } : v))
    );
  };

  const deleteVehicle = (id: string) => {
    setVehicles((list) => list.filter((v) => v.id !== id));
  };

  const value: VehicleContextValue = {
    vehicles,
    getVehicle,
    addVehicle,
    updateVehicle,
    deleteVehicle,
  };

  return (
    <VehicleContext.Provider value={value}>
      {children}
    </VehicleContext.Provider>
  );
}

export function useVehicles() {
  const value = useContext(VehicleContext);
  if (!value) {
    throw new Error('Contexto em falta. Certifique-se de envolver com VehicleProvider.');
  }
  return value;
}
