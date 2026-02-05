package com.vacaplans.controller;

import com.vacaplans.DTO.DestinationDTO;
import com.vacaplans.model.Destination;
import com.vacaplans.service.DestinationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("api/destination")
@RequiredArgsConstructor
public class DestinationController {
    private final DestinationService destinationService ;
    @PostMapping(value="/add/{name}", consumes = "multipart/form-data")
    public ResponseEntity<Destination> add(
            @PathVariable String name ,
            @RequestPart(value="image")MultipartFile image
            ) {
        Destination destinationDTO = destinationService.add(name, image);
      return ResponseEntity.ok(destinationDTO);
    }

    @GetMapping
    public ResponseEntity<List<DestinationDTO>> findAll(){
      return   ResponseEntity.ok(destinationService.findDestination());
    }

}
