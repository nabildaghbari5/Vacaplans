package com.vacaplans.controller;

import com.vacaplans.DTO.travelSectionDTO.TravelInfoSectionRequest;
import com.vacaplans.DTO.travelSectionDTO.TravelInfoSectionResponse;
import com.vacaplans.model.travelInfoSection.TravelInfo;
import com.vacaplans.model.travelInfoSection.TravelInfoSection;
import com.vacaplans.service.travelInfoSection.TravelInfoSectionService;
import com.vacaplans.service.travelInfoSection.TravelInfoService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/travelInfoSection")
@RequiredArgsConstructor
public class TravelInfoSectionController {

    private final TravelInfoService travelInfoService ;
    private final TravelInfoSectionService travelInfoSectionService;

    @PostMapping("/headerSection")
    public ResponseEntity<TravelInfoSection> createTravelSection(@RequestBody TravelInfoSection travelInfoSection){
        TravelInfoSection response = travelInfoSectionService.createSection(travelInfoSection);
      return  ResponseEntity.ok(response);
    }

    @GetMapping("/headerSection")
    public ResponseEntity<TravelInfoSection> findSection(){
      return ResponseEntity.ok(travelInfoSectionService.findSection()) ;
    }

    @PostMapping(value="/travelInfoCard", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<TravelInfo> saveTravelInfoCard(
            @RequestPart("travelInfo") TravelInfoSectionRequest travelInfoSectionRequest ,
            @RequestPart("icon") MultipartFile icon ){
        TravelInfo response = travelInfoService.createTravelInfo(travelInfoSectionRequest, icon);
         return ResponseEntity.ok(response) ;
    }

    @GetMapping("travelInfoCard")
    public ResponseEntity<List<TravelInfoSectionResponse>> findTravelInfCard(){
        List<TravelInfoSectionResponse>  response =travelInfoService.findAll();
        return ResponseEntity.ok(response);
    }
}
