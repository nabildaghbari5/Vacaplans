package com.vacaplans.service.serviceImpl;

import com.vacaplans.DTO.DestinationDTO;
import com.vacaplans.DTO.TripPlannerDTO;
import com.vacaplans.DTO.TripPlannerRequest;
import com.vacaplans.exception.NotFoundException;
import com.vacaplans.file.FileStorageService;
import com.vacaplans.file.FileUtils;
import com.vacaplans.model.Destination;
import com.vacaplans.model.TripPlanner;
import com.vacaplans.repository.TripPlannerRepository;
import com.vacaplans.service.TripPlannerService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TripPlannerServiceImpl implements TripPlannerService {

    private final TripPlannerRepository tripPlannerRepository ;
    private final FileStorageService fileStorageService ;

    @Override
    public TripPlanner create(TripPlanner dto) {
        return null;
    }

    @Override
    public TripPlanner add(TripPlannerRequest request, MultipartFile image) {
        TripPlanner trip = new TripPlanner();
        trip.setTitle(request.getTitle());
        trip.setDescription(request.getDescription());
        trip.setButtonLabel(request.getButtonLabel());

        String uploadImage=null;
        if(image!=null){
            uploadImage= fileStorageService.saveFile(image , "PripPlanner");
        }
        trip.setImage(uploadImage);
        return tripPlannerRepository.save(trip);
    }

    @Override
    public List<TripPlannerDTO> findAllTripePlanner() {
        return tripPlannerRepository.findAll()
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    private TripPlannerDTO mapToDTO (TripPlanner tripPlanner){
        TripPlannerDTO dto = new TripPlannerDTO();
        dto.setId(tripPlanner.getId());
        dto.setTitle(tripPlanner.getTitle());
        dto.setDescription(tripPlanner.getDescription());
        dto.setButtonLabel(tripPlanner.getButtonLabel());
        dto.setImage(FileUtils.readFileFromLocation(tripPlanner.getImage()));
        return dto;
    }

    @Override
    public TripPlanner update(Integer integer, TripPlanner dto) throws NotFoundException {
        return null;
    }

    @Override
    public TripPlanner findById(Integer integer) throws NotFoundException {
        return null;
    }

    @Override
    public List<TripPlanner> findAll() {
        return null;
    }

    @Override
    public Page<TripPlanner> findPage(int pageSize, int pageNumber) {
        return null;
    }

    @Override
    public void delete(Integer integer) throws NotFoundException {

    }


}
