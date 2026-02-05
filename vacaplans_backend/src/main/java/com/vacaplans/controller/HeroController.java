package com.vacaplans.controller;

import com.vacaplans.DTO.HeroDTO;
import com.vacaplans.DTO.HeroRequest;
import com.vacaplans.DTO.TripPlannerDTO;
import com.vacaplans.DTO.TripPlannerRequest;
import com.vacaplans.model.Hero;
import com.vacaplans.model.TripPlanner;
import com.vacaplans.service.HeroService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("api/hero")
@RequiredArgsConstructor
public class HeroController {

    private final HeroService heroService ;

    @PostMapping(value = "/add", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Hero> add(
            @ModelAttribute HeroRequest request,
            @RequestPart("image") MultipartFile image
    ) {
        Hero destination = heroService.add(request, image);
        return ResponseEntity.ok(destination);
    }

    @GetMapping
    public ResponseEntity<List<HeroDTO>> findAll(){
        return   ResponseEntity.ok(heroService.findAllHero());
    }
}
