package com.TripFinder.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "hotel_bookings")
@Data
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class HotelBooking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long hotelId;
    private String hotelName;
    private String hotelPhone;
    private String hotelEmail;
    private String city;

    private String checkInDate;
    private String checkOutDate;

    private Integer adultsCount;
    private Integer childrenCount;
    private Integer totalPeople;

    private Double totalAmount;

    private Long userId; // from frontend localStorage

    private String cardholderName;
    private String cardNumber;
    private String expiry;
    private String cvv;

    private String upiId; // NA if card is used
}
