class FeeCalculationService {
  static calculateFee(entryTime, exitTime, vehicleType) {
    const durationMs = exitTime - entryTime;
    const hours = Math.ceil(durationMs / (1000 * 60 * 60));
    const rate = FeeConfiguration.getRate(vehicleType);
    return hours * rate;
  }
}
