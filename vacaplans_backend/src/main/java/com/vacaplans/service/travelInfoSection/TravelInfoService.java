package com.vacaplans.service.travelInfoSection;

import com.vacaplans.DTO.travelSectionDTO.TravelInfoSectionRequest;
import com.vacaplans.DTO.travelSectionDTO.TravelInfoSectionResponse;
import com.vacaplans.model.travelInfoSection.TravelInfo;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface TravelInfoService {
    TravelInfo createTravelInfo(TravelInfoSectionRequest travelInfoSectionRequest, MultipartFile icon);

    List<TravelInfoSectionResponse> findAll();
}
