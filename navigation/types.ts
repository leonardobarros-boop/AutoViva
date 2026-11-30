export type RootStackParamList = {
  Home: undefined;
  Vehicles: undefined;
  VehicleDetail: { vehicleId: string };
  VehicleForm: { vehicleId?: string } | undefined;
};
