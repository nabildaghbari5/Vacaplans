package com.vacaplans.DTO.travelDTO;


import com.vacaplans.model.TravelOption;
import com.vacaplans.model.travelDetails.TravelDetails;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class TravelDetailResponse {
    private Integer id;
    private String destination;
    private String location;
    private String duration;
    private String price;
    private List<TravelOption> travelOptions;
    private TravelDetails travelDetails;
    private List<MediaDTO> medias;
    private List<ProgramDTO> programs;
}