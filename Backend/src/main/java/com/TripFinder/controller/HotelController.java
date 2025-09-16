package com.TripFinder.controller;

import com.TripFinder.dto.HotelDTO;
import com.TripFinder.entity.Hotel;
import com.TripFinder.response.HotelResponse;
import com.TripFinder.service.HotelService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin
@RequestMapping("/hotels")
public class HotelController {

    @Autowired
    private HotelService hotelService;

    @GetMapping("/")
    public ResponseEntity<HotelResponse<Hotel>> getAllHotels(@RequestParam(defaultValue = "0") int skip,
            @RequestParam(defaultValue = "30") int limit) {
        List<Hotel> allHotels = hotelService.getAllHotels();

        int fromIndex = Math.min(skip, allHotels.size());
        int toIndex = Math.min(limit + skip, allHotels.size());

        List<Hotel> structuredList = allHotels.subList(fromIndex, toIndex);

        HotelResponse<Hotel> response = new HotelResponse<>();
        response.setAllHotels(structuredList);
        response.setSkip(skip);
        response.setLimit(limit);
        response.setTotal(allHotels.size());

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getHotelById(@PathVariable int id) {
        Optional<Hotel> hotel = hotelService.getHotelById(id);

        if (hotel.isEmpty()) {
            return new ResponseEntity<>("Hotel not found", HttpStatus.NOT_FOUND);
        }

        return new ResponseEntity<>(hotel.get(), HttpStatus.OK);
    }

    @PostMapping("/")
    public ResponseEntity<Hotel> saveHotel(@RequestBody HotelDTO hotelDTO) {
        Hotel hotel = new Hotel();
        hotel.setRatings(hotelDTO.getRatings());
        hotel.setImageUrl(hotelDTO.getImageUrl());
        hotel.setHotelName(hotelDTO.getHotelName());
        hotel.setRent(hotelDTO.getRent());
        hotel.setCity(hotelDTO.getCity());
        hotel.setPhone(hotelDTO.getPhone());
        hotel.setEmail(hotelDTO.getEmail());

        return new ResponseEntity<>(hotelService.saveHotel(hotel), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateHotel(@RequestBody HotelDTO hotelDTO, @PathVariable int id) {
        Optional<Hotel> existingHotel = hotelService.getHotelById(id);

        if (existingHotel.isEmpty()) {
            return new ResponseEntity<>("Hotel not found", HttpStatus.NOT_FOUND);
        }

        Hotel hotel = existingHotel.get();
        hotel.setRatings(hotelDTO.getRatings());
        hotel.setImageUrl(hotelDTO.getImageUrl());
        hotel.setHotelName(hotelDTO.getHotelName());
        hotel.setRent(hotelDTO.getRent());
        hotel.setCity(hotelDTO.getCity());
        hotel.setPhone(hotelDTO.getPhone());
        hotel.setEmail(hotelDTO.getEmail());

        return new ResponseEntity<>(hotelService.saveHotel(hotel), HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteHotel(@PathVariable int id) {
        Optional<Hotel> existingHotel = hotelService.getHotelById(id);

        if (existingHotel.isEmpty()) {
            return new ResponseEntity<>("Hotel not found", HttpStatus.NOT_FOUND);
        }

        hotelService.deleteHotelById(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
