class ParkingSpot {
  constructor(spotId, floorId, spotType) {
    this.spotId = spotId;
    this.floorId = floorId;
    this.spotType = spotType;
    this.status = SpotStatus.AVAILABLE;
  }

  occupy() {
    this.status = SpotStatus.OCCUPIED;
  }

  release() {
    this.status = SpotStatus.AVAILABLE;
  }
}
