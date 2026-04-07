package com.hotelbooking.service;

import com.hotelbooking.exception.ResourceNotFoundException;
import com.hotelbooking.model.Hotel;
import com.hotelbooking.model.HotelImage;
import com.hotelbooking.repository.HotelImageRepository;
import com.hotelbooking.repository.HotelRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class HotelService {

    private final HotelRepository hotelRepository;
    private final HotelImageRepository hotelImageRepository;
    private final FileStorageService fileStorageService;

    public List<Hotel> getAllHotels() {
        return hotelRepository.findAll();
    }

    public Hotel getHotelById(Long id) {
        return hotelRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Hotel", "id", id));
    }

    public List<Hotel> searchHotelsByCity(String city) {
        return hotelRepository.findByCityContainingIgnoreCase(city);
    }

    public List<Hotel> searchHotelsByName(String name) {
        return hotelRepository.findByNameContainingIgnoreCase(name);
    }

    @Transactional
    public Hotel createHotel(Hotel hotel) {
        return hotelRepository.save(hotel);
    }

    @Transactional
    public Hotel updateHotel(Long id, Hotel hotelDetails) {
        Hotel hotel = getHotelById(id);
        hotel.setName(hotelDetails.getName());
        hotel.setCity(hotelDetails.getCity());
        hotel.setArea(hotelDetails.getArea());
        hotel.setAddress(hotelDetails.getAddress());
        hotel.setDescription(hotelDetails.getDescription());
        hotel.setRating(hotelDetails.getRating());
        hotel.setCheckInTime(hotelDetails.getCheckInTime());
        hotel.setCheckOutTime(hotelDetails.getCheckOutTime());
        hotel.setAmenities(hotelDetails.getAmenities());
        return hotelRepository.save(hotel);
    }

    @Transactional
    public void deleteHotel(Long id) {
        Hotel hotel = getHotelById(id);
        // Clean up image files from disk
        List<HotelImage> images = hotelImageRepository.findByHotelId(id);
        for (HotelImage image : images) {
            fileStorageService.deleteFile(image.getFileName());
        }
        hotelRepository.delete(hotel);
    }

    // ========================
    // Image Management
    // ========================

    @Transactional
    public List<HotelImage> uploadImages(Long hotelId, List<MultipartFile> files) {
        Hotel hotel = getHotelById(hotelId);
        List<HotelImage> savedImages = new ArrayList<>();

        for (MultipartFile file : files) {
            String storedFileName = fileStorageService.storeFile(file);
            String imageUrl = "/uploads/hotel-images/" + storedFileName;

            HotelImage hotelImage = HotelImage.builder()
                    .fileName(storedFileName)
                    .fileType(file.getContentType())
                    .fileSize(file.getSize())
                    .imageUrl(imageUrl)
                    .hotel(hotel)
                    .build();

            savedImages.add(hotelImageRepository.save(hotelImage));
        }

        return savedImages;
    }

    public List<HotelImage> getHotelImages(Long hotelId) {
        // Verify hotel exists
        getHotelById(hotelId);
        return hotelImageRepository.findByHotelId(hotelId);
    }

    @Transactional
    public void deleteImage(Long imageId) {
        HotelImage image = hotelImageRepository.findById(imageId)
                .orElseThrow(() -> new ResourceNotFoundException("HotelImage", "id", imageId));
        fileStorageService.deleteFile(image.getFileName());
        hotelImageRepository.delete(image);
    }
}
