class ParkingSpotService {
  constructor(spots) {
    this.spots = spots; // in-memory list
  }

  getAllowedSpotTypes(vehicleType) {
    switch (vehicleType) {
      case VehicleType.MOTORCYCLE:
        return [SpotType.MOTORCYCLE, SpotType.COMPACT];
      case VehicleType.CAR:
        return [SpotType.COMPACT];
      case VehicleType.BUS:
        return [SpotType.LARGE];
      default:
        return [];
    }
  }

  findAvailableSpot(vehicleType) {
    const allowedSpotTypes = this.getAllowedSpotTypes(vehicleType);

    for (const spot of this.spots) {
      if (
        allowedSpotTypes.includes(spot.spotType) &&
        spot.status === SpotStatus.AVAILABLE
      ) {
        spot.occupy(); // lock immediately
        return spot;
      }
    }

    throw new Error("No available parking spot");
  }

  releaseSpot(spotId) {
    const spot = this.spots.find(s => s.spotId === spotId);
    if (spot) {
      spot.release();
    }
  }
}
