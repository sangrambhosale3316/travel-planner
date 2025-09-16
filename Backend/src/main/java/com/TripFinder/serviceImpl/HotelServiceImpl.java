package com.TripFinder.serviceImpl;

import com.TripFinder.entity.Hotel;
import com.TripFinder.repository.HotelRepo;
import com.TripFinder.service.HotelService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class HotelServiceImpl implements HotelService {

    @Autowired
    private HotelRepo hotelRepo;

    @Override
    public List<Hotel> getAllHotels() {
        return hotelRepo.findAll();
    }

    @Override
    public Optional<Hotel> getHotelById(int id) {
        return hotelRepo.findById(id);
    }

    @Override
    public Hotel saveHotel(Hotel hotel) {
        return hotelRepo.save(hotel);
    }

    @Override
    public void deleteHotelById(int id) {
        hotelRepo.deleteById(id);
    }
}
