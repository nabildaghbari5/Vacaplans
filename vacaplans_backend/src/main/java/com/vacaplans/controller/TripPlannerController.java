package com.vacaplans.controller;

import com.vacaplans.DTO.DestinationDTO;
import com.vacaplans.DTO.TripPlannerDTO;
import com.vacaplans.DTO.TripPlannerRequest;
import com.vacaplans.model.Destination;
import com.vacaplans.model.TripPlanner;
import com.vacaplans.service.TripPlannerService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/tripePlanner")
@RequiredArgsConstructor
public class TripPlannerController {

      private final TripPlannerService tripPlannerService ;

      @PostMapping(value = "/add", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
      public ResponseEntity<TripPlanner> add(
              @ModelAttribute TripPlannerRequest request,
              @RequestPart("image") MultipartFile image
      ) {
            TripPlanner destination = tripPlannerService.add(request, image);
            return ResponseEntity.ok(destination);
      }

      @GetMapping
      public ResponseEntity<List<TripPlannerDTO>> findAll(){
            return   ResponseEntity.ok(tripPlannerService.findAllTripePlanner());
      }


}
