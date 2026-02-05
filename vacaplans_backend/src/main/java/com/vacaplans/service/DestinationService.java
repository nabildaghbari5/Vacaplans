package com.vacaplans.service;

import com.vacaplans.DTO.DestinationDTO;
import com.vacaplans.model.Destination;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface DestinationService  extends  BaseService<Destination , Integer>{
    Destination add(String name, MultipartFile image);

    List<DestinationDTO> findDestination();
}
