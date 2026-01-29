class TicketService {
  constructor() {
    this.tickets = new Map();
    this.ticketCounter = 1;
  }

  createTicket(vehicle, spot) {
    const ticket = new ParkingTicket(
      this.ticketCounter++,
      vehicle,
      spot
    );
    this.tickets.set(ticket.ticketId, ticket);
    return ticket;
  }

  getTicket(ticketId) {
    return this.tickets.get(ticketId);
  }

  closeTicket(ticketId, fee) {
    const ticket = this.getTicket(ticketId);
    if (!ticket || ticket.status === TicketStatus.CLOSED) {
      throw new Error("Invalid ticket");
    }
    ticket.closeTicket(fee);
    return ticket;
  }
}
