package com.vacaplans.controller;

import com.vacaplans.DTO.travelDTO.TravelCreateRequest;
import com.vacaplans.DTO.travelDTO.TravelDTO;
import com.vacaplans.DTO.travelDTO.TravelDetailResponse;
import com.vacaplans.exception.NotFoundException;
import com.vacaplans.service.TravelService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("api/travel")
@RequiredArgsConstructor
public class TravelController {

    private final TravelService travelService ;


    @PostMapping(value="", consumes = "multipart/form-data")
    public ResponseEntity<?> create(
            @RequestPart("travel") TravelCreateRequest travelRequest ,
            @RequestPart(value = "pictureCover", required = false) MultipartFile pictureCover,
            @RequestPart(value = "medias", required = false) List<MultipartFile> medias
     ) {
    TravelDTO response = travelService.save(travelRequest , pictureCover , medias) ;
    return  new ResponseEntity<>(response , HttpStatus.CREATED);
    }

    @GetMapping("/page")
    public ResponseEntity<Page<TravelDTO>> findPage(
               @RequestParam(defaultValue = "6") int pageSize ,
               @RequestParam(defaultValue="0")  int pageNumber
    ){
       Page<TravelDTO>  response = travelService.findPage(pageSize,pageNumber);
        return new ResponseEntity<>(response , HttpStatus.OK) ;
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> findById(@PathVariable Integer id) throws NotFoundException {
        TravelDetailResponse travelDTO = travelService.findDetailTravel(id)    ;
      return new ResponseEntity<>(travelDTO , HttpStatus.OK);
    }

    @PutMapping("/favorite/{id}")
    public ResponseEntity<TravelDTO> toggleFavorite(@PathVariable Integer id){
       return ResponseEntity.ok(travelService.toggleFavorite(id));
    }

    @GetMapping("/favorites")
    public ResponseEntity<List<TravelDTO>>  getTop4Favorites(){
       return ResponseEntity.ok(travelService.getTop4Favorites());
    }
}
