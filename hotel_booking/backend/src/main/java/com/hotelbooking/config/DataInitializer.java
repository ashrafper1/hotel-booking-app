package com.hotelbooking.config;

import com.hotelbooking.model.User;
import com.hotelbooking.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initData(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            if (!userRepository.existsByEmail("admin@hotel.com")) {
                User admin = User.builder()
                        .name("Admin User")
                        .email("admin@hotel.com")
                        .password(passwordEncoder.encode("admin123"))
                        .role(User.Role.ADMIN)
                        .phoneNumber("1234567890")
                        .build();
                userRepository.save(admin);
            }
            if (!userRepository.existsByEmail("lokesh@gmail.com")) {
                User user = User.builder()
                        .name("Lokesh")
                        .email("lokesh@gmail.com")
                        .password(passwordEncoder.encode("password123"))
                        .role(User.Role.USER)
                        .phoneNumber("0987654321")
                        .build();
                userRepository.save(user);
            }
        };
    }
}
