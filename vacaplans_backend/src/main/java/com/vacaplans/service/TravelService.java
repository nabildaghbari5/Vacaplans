package com.vacaplans.service;

import com.vacaplans.DTO.travelDTO.TravelCreateRequest;
import com.vacaplans.DTO.travelDTO.TravelDTO;
import com.vacaplans.DTO.travelDTO.TravelDetailResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface TravelService extends BaseService<TravelDTO, Integer>{
    TravelDTO save(TravelCreateRequest travelRequest, MultipartFile pictureCover, List<MultipartFile> medias);

     TravelDetailResponse findDetailTravel(Integer id);
    TravelDTO toggleFavorite(Integer id);

    List<TravelDTO> getTop4Favorites();

}
