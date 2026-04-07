package com.hotelbooking.controller;

import com.hotelbooking.model.Booking;
import com.hotelbooking.model.User;
import com.hotelbooking.repository.BookingRepository;
import com.hotelbooking.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/db-check")
@RequiredArgsConstructor
public class DebugController {

    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;

    @GetMapping("/bookings")
    public List<String> checkBookings() {
        return bookingRepository.findAll().stream()
                .map(b -> String.format("ID: %d, UserID: %d, UserEmail: %s, RoomID: %d, Status: %s", 
                        b.getId(), b.getUser().getId(), b.getUser().getEmail(), b.getRoom().getId(), b.getStatus()))
                .collect(Collectors.toList());
    }

    @GetMapping("/users")
    public List<String> checkUsers() {
        return userRepository.findAll().stream()
                .map(u -> String.format("ID: %d, Email: %s, Role: %s", u.getId(), u.getEmail(), u.getRole()))
                .collect(Collectors.toList());
    }
}
