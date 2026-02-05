package com.vacaplans.service;

import com.vacaplans.DTO.TripPlannerDTO;
import com.vacaplans.DTO.TripPlannerRequest;
import com.vacaplans.model.TripPlanner;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface TripPlannerService  extends BaseService<TripPlanner,Integer>{
    TripPlanner add(TripPlannerRequest tripPlanner, MultipartFile image);

    List<TripPlannerDTO> findAllTripePlanner();
}
