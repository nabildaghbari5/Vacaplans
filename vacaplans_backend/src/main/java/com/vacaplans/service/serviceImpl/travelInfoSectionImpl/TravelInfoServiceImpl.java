package com.vacaplans.service.serviceImpl.travelInfoSectionImpl;

import com.vacaplans.DTO.HeroDTO;
import com.vacaplans.DTO.travelSectionDTO.TravelInfoSectionRequest;
import com.vacaplans.DTO.travelSectionDTO.TravelInfoSectionResponse;
import com.vacaplans.file.FileStorageService;
import com.vacaplans.file.FileUtils;
import com.vacaplans.model.Hero;
import com.vacaplans.model.travelInfoSection.TravelInfo;
import com.vacaplans.repository.travelInfoSection.TravelInfoRepository;
import com.vacaplans.service.travelInfoSection.TravelInfoService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TravelInfoServiceImpl implements TravelInfoService {
      private final TravelInfoRepository travelInfoRepository ;
      private final FileStorageService fileStorageService ;

    @Override
    public TravelInfo createTravelInfo(TravelInfoSectionRequest travelInfoSectionRequest, MultipartFile icon) {
        TravelInfo travelInfo = new TravelInfo();
         //information base
        travelInfo.setLink(travelInfoSectionRequest.getLink());
        travelInfo.setLinkText(travelInfoSectionRequest.getLinkText());
        travelInfo.setTitle(travelInfoSectionRequest.getTitle());
        //icon
        String uploadIcon=null;
        if(icon!=null){
         uploadIcon=fileStorageService.saveFile(icon , "TravelInfoSection");
        }
        travelInfo.setIcon(uploadIcon);
        return travelInfoRepository.save(travelInfo);
    }

    @Override
    public List<TravelInfoSectionResponse> findAll() {
        return travelInfoRepository.findAll()
                .stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    private TravelInfoSectionResponse mapToDto (TravelInfo travelInfo ){
        TravelInfoSectionResponse dto = new TravelInfoSectionResponse();
        dto.setId(travelInfo.getId());
        dto.setTitle(travelInfo.getTitle());
        dto.setLink(travelInfo.getLink());
        dto.setLinkText(travelInfo.getLinkText());
        dto.setIcon(FileUtils.readFileFromLocation(travelInfo.getIcon()));
        return dto;
    }
}
