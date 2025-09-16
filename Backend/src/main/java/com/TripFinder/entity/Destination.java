package com.TripFinder.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "destinations")
@Data
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class Destination {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
     
    @Lob
    private String backImage;
    private String location;
    private String city;
    @Lob
    private String description;
    @Lob
    private String overviewImage;
    @Lob
    private String popularSpots;
}
