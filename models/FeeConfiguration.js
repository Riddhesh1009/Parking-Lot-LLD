class FeeConfiguration {
  static rates = {
    [VehicleType.MOTORCYCLE]: 1,
    [VehicleType.CAR]: 2,
    [VehicleType.BUS]: 5,
  };

  static getRate(vehicleType) {
    return this.rates[vehicleType];
  }
}
