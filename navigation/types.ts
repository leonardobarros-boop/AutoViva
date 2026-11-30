export type RootStackParamList = {
  Home: undefined;
  Login: undefined;
  Profile: undefined;
  Vehicles: undefined;
  VehicleDetail: { vehicleId: string };
  VehicleForm: { vehicleId?: string } | undefined;
};
