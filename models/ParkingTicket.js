class ParkingTicket {
  constructor(ticketId, vehicle, spot) {
    this.ticketId = ticketId;
    this.vehicle = vehicle;
    this.spot = spot;
    this.entryTime = new Date();
    this.exitTime = null;
    this.status = TicketStatus.ACTIVE;
    this.fee = 0;
  }

  closeTicket(fee) {
    this.exitTime = new Date();
    this.fee = fee;
    this.status = TicketStatus.CLOSED;
  }
}
