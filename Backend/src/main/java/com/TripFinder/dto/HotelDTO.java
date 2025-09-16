package com.TripFinder.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class HotelDTO {

    private String ratings;
    private String imageUrl;
    private String hotelName;
    private double rent;
    private String city;
    private String phone;
    private String email;
}
