package com.TripFinder.serviceImpl;

import com.TripFinder.dto.HotelBookingDTO;
import com.TripFinder.entity.HotelBooking;
import com.TripFinder.repository.HotelBookingRepo;
import com.TripFinder.service.HotelBookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class HotelBookingServiceImpl implements HotelBookingService {

    @Autowired
    private HotelBookingRepo hotelBookingRepo;

    @Override
    public List<HotelBooking> getAllBookings() {
        return hotelBookingRepo.findAll();
    }

    @Override
    public Optional<HotelBooking> getBookingById(Long id) {
        return hotelBookingRepo.findById(id);
    }

    @Override
    public HotelBooking saveBooking(HotelBookingDTO dto) {
        HotelBooking booking = new HotelBooking();

        booking.setHotelId(dto.getHotelId());
        booking.setHotelName(dto.getHotelName());
        booking.setHotelPhone(dto.getHotelPhone());
        booking.setHotelEmail(dto.getHotelEmail());
        booking.setCity(dto.getCity());

        booking.setCheckInDate(dto.getCheckInDate());
        booking.setCheckOutDate(dto.getCheckOutDate());

        booking.setAdultsCount(dto.getAdultsCount());
        booking.setChildrenCount(dto.getChildrenCount());
        booking.setTotalPeople(dto.getTotalPeople());

        booking.setTotalAmount(dto.getTotalAmount());

        booking.setUserId(dto.getUserId()); // from frontend localStorage

        booking.setCardholderName(dto.getCardholderName());
        booking.setCardNumber(dto.getCardNumber());
        booking.setExpiry(dto.getExpiry());
        booking.setCvv(dto.getCvv());
        booking.setUpiId(dto.getUpiId());

        return hotelBookingRepo.save(booking);
    }

    @Override
    public HotelBooking saveBookingEntity(HotelBooking booking) {
        return hotelBookingRepo.save(booking);
    }

    @Override
    public void deleteBookingById(Long id) {
        hotelBookingRepo.deleteById(id);
    }
}
