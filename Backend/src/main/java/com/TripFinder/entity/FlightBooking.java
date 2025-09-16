package com.TripFinder.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "flight_bookings")
@Data
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class FlightBooking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long flightId;
    private String flightName;
    private String fromCity;
    private String toCity;
    private String departureTime;
    private String arrivalTime;

    private String selectedClass; // economy, business, etc.

    private String idType;
    private String idNumber;

    private Integer adultsCount;
    private Double adultsTicketPrice;

    private Integer childrenCount;
    private Double childrenTicketPrice;

    private Integer infantsCount;
    private Double infantsTicketPrice;

    private Double totalAmount;

    private Long userId; // from frontend localStorage

    private String cardNumber;
    private String expiry;
    private String cvv;
    private String cardholderName;

    private String upiId; // NA if card is used
}
