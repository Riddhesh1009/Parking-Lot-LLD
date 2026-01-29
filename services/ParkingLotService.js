class ParkingLotService {
  constructor(spotService, ticketService) {
    this.spotService = spotService;
    this.ticketService = ticketService;
  }

  handleVehicleEntry(vehicle) {
    const spot = this.spotService.findAvailableSpot(vehicle.vehicleType);
    const ticket = this.ticketService.createTicket(vehicle, spot);
    return ticket.ticketId;
  }

  handleVehicleExit(ticketId) {
    const ticket = this.ticketService.getTicket(ticketId);

    if (!ticket || ticket.status === TicketStatus.CLOSED) {
      throw new Error("Invalid ticket");
    }

    const exitTime = new Date();
    const fee = FeeCalculationService.calculateFee(
      ticket.entryTime,
      exitTime,
      ticket.vehicle.vehicleType
    );

    this.ticketService.closeTicket(ticketId, fee);
    this.spotService.releaseSpot(ticket.spot.spotId);

    return fee;
  }
}
