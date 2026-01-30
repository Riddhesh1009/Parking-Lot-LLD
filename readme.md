Smart Parking Lot System (Backend – Low Level Design)
📌 Overview

This project implements the low-level design of a Smart Parking Lot backend system.
It manages vehicle entry/exit, parking spot allocation, time tracking, and fee calculation based on vehicle type.

🎯 Objectives
Automatically assign parking spots based on vehicle size
Track entry and exit times
Calculate parking fees accurately
Maintain real-time availability of parking spots
Handle concurrent vehicle entry and exit scenarios

🧱 System Components
1. Models
Vehicle – Represents a vehicle entering the parking lot
ParkingSpot – Represents individual parking spots
ParkingTicket – Tracks parking duration and fees

2. Services
ParkingSpotService - Finds and locks available spots - Releases spots on exit
TicketService - Creates and closes parking tickets
FeeCalculationService - Calculates parking fees
ParkingLotService - Acts as a facade coordinating all services

🚗 Vehicle & Spot Mapping
| Vehicle Type | Allowed Spot Types  |
| ------------ | ------------------- |
| Motorcycle   | Motorcycle, Compact |
| Car          | Compact             |
| Bus          | Large               |

💰 Fee Structure (Per Hour)
| Vehicle Type | Rate |
| ------------ | ---- |
| Motorcycle   | $1   |
| Car          | $2   |
| Bus          | $5   |

Note: Parking duration is rounded up to the nearest hour.

🔄 Flow Diagram
Vehicle Entry
1. Vehicle arrives
2. System finds suitable available spot
3. Parking ticket is created
4. Spot is marked as occupied

Vehicle Exit
1. Ticket is validated
2. Parking duration is calculated
3. Fee is computed
4. Spot is released
5. Ticket is closed