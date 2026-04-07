package com.hotelbooking.service;

import com.hotelbooking.model.Booking;
import com.hotelbooking.model.Room;
import com.hotelbooking.model.User;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailService {

    private final JavaMailSender mailSender;

    @Async
    public void sendBookingConfirmation(User user, Booking booking, Room room) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(user.getEmail());
            message.setSubject("Hotel Booking Confirmation - Booking #" + booking.getId());
            message.setText(buildConfirmationEmailBody(user, booking, room));
            mailSender.send(message);
            log.info("Booking confirmation email sent to: {}", user.getEmail());
        } catch (Exception e) {
            log.error("Failed to send booking confirmation email to {}: {}", user.getEmail(), e.getMessage());
        }
    }

    @Async
    public void sendBookingCancellation(User user, Booking booking, Room room) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(user.getEmail());
            message.setSubject("Hotel Booking Cancellation - Booking #" + booking.getId());
            message.setText(buildCancellationEmailBody(user, booking, room));
            mailSender.send(message);
            log.info("Booking cancellation email sent to: {}", user.getEmail());
        } catch (Exception e) {
            log.error("Failed to send booking cancellation email to {}: {}", user.getEmail(), e.getMessage());
        }
    }

    private String buildConfirmationEmailBody(User user, Booking booking, Room room) {
        return String.format("""
                Dear %s,
                
                Your hotel booking has been confirmed successfully!
                
                Booking Details:
                ─────────────────────────────────
                Booking ID    : #%d
                Room Type     : %s
                Check-in Date : %s
                Check-out Date: %s
                Total Price   : $%.2f
                Status        : %s
                ─────────────────────────────────
                
                Thank you for choosing our hotel booking service.
                We look forward to welcoming you!
                
                Best regards,
                Hotel Booking Team
                """,
                user.getName(),
                booking.getId(),
                room.getRoomType(),
                booking.getCheckInDate(),
                booking.getCheckOutDate(),
                booking.getTotalPrice(),
                booking.getStatus()
        );
    }

    private String buildCancellationEmailBody(User user, Booking booking, Room room) {
        return String.format("""
                Dear %s,
                
                Your hotel booking has been cancelled.
                
                Cancelled Booking Details:
                ─────────────────────────────────
                Booking ID    : #%d
                Room Type     : %s
                Check-in Date : %s
                Check-out Date: %s
                Total Price   : $%.2f (Refund will be processed)
                Status        : CANCELLED
                ─────────────────────────────────
                
                If you did not request this cancellation, please contact our support team.
                
                Best regards,
                Hotel Booking Team
                """,
                user.getName(),
                booking.getId(),
                room.getRoomType(),
                booking.getCheckInDate(),
                booking.getCheckOutDate(),
                booking.getTotalPrice()
        );
    }
}
