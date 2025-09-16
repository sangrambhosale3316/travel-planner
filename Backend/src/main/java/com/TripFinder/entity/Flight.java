package com.TripFinder.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "flights")
@Data
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class Flight {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String flightName;
    private String fromCity;
    private String toCity;
    private String departureTime;
    private String arrivalTime;

    private double economyPrice;
    private double premiumEconomyPrice;
    private double businessPrice;
}
