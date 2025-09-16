package com.TripFinder.service;

import com.TripFinder.entity.Hotel;
import java.util.List;
import java.util.Optional;

public interface HotelService {
    List<Hotel> getAllHotels();
    Optional<Hotel> getHotelById(int id);
    Hotel saveHotel(Hotel hotel);
    void deleteHotelById(int id);
}
