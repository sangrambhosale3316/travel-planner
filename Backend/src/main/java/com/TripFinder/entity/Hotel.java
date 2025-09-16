package com.TripFinder.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "hotels")
@Data
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class Hotel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String ratings;
    @Lob
    private String imageUrl;
    private String hotelName;
    private double rent;
    private String city;
    private String phone;
    private String email;
}
