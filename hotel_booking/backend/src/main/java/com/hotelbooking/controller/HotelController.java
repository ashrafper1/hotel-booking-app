package com.hotelbooking.controller;

import com.hotelbooking.dto.ApiResponse;
import com.hotelbooking.model.Hotel;
import com.hotelbooking.model.HotelImage;
import com.hotelbooking.service.HotelService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/hotels")
@RequiredArgsConstructor
public class HotelController {

    private final HotelService hotelService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Hotel>>> getAllHotels() {
        List<Hotel> hotels = hotelService.getAllHotels();
        return ResponseEntity.ok(ApiResponse.success("Hotels retrieved successfully", hotels));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Hotel>> getHotelById(@PathVariable Long id) {
        Hotel hotel = hotelService.getHotelById(id);
        return ResponseEntity.ok(ApiResponse.success("Hotel retrieved successfully", hotel));
    }

    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<Hotel>>> searchHotels(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) String name) {
        List<Hotel> hotels;
        if (city != null && !city.isBlank()) {
            hotels = hotelService.searchHotelsByCity(city);
        } else if (name != null && !name.isBlank()) {
            hotels = hotelService.searchHotelsByName(name);
        } else {
            hotels = hotelService.getAllHotels();
        }
        return ResponseEntity.ok(ApiResponse.success("Hotels search results", hotels));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Hotel>> createHotel(@Valid @RequestBody Hotel hotel) {
        Hotel createdHotel = hotelService.createHotel(hotel);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Hotel created successfully", createdHotel));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Hotel>> updateHotel(
            @PathVariable Long id, @Valid @RequestBody Hotel hotel) {
        Hotel updatedHotel = hotelService.updateHotel(id, hotel);
        return ResponseEntity.ok(ApiResponse.success("Hotel updated successfully", updatedHotel));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteHotel(@PathVariable Long id) {
        hotelService.deleteHotel(id);
        return ResponseEntity.ok(ApiResponse.success("Hotel deleted successfully"));
    }

    // ========================
    // Image Endpoints
    // ========================

    @PostMapping(value = "/{id}/images", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<List<HotelImage>>> uploadImages(
            @PathVariable Long id,
            @RequestParam("files") List<MultipartFile> files) {
        List<HotelImage> images = hotelService.uploadImages(id, files);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Images uploaded successfully", images));
    }

    @GetMapping("/{id}/images")
    public ResponseEntity<ApiResponse<List<HotelImage>>> getHotelImages(@PathVariable Long id) {
        List<HotelImage> images = hotelService.getHotelImages(id);
        return ResponseEntity.ok(ApiResponse.success("Hotel images retrieved successfully", images));
    }

    @DeleteMapping("/images/{imageId}")
    public ResponseEntity<ApiResponse<Void>> deleteImage(@PathVariable Long imageId) {
        hotelService.deleteImage(imageId);
        return ResponseEntity.ok(ApiResponse.success("Image deleted successfully"));
    }
}

