package com.vacaplans.DTO.travelDTO;

import com.vacaplans.file.FileUtils;
import com.vacaplans.model.TravelOption;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class TravelDTO {
    private Integer id ;
    private String destination;
    private String location;
    private String duration;
    private String price;
    private boolean favorite;
    private byte[] pictureCover;
    private List<TravelOption> travelOptions;
 }


