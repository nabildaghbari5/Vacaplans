package com.vacaplans.DTO.travelDTO;

import com.vacaplans.model.Program;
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
public class TravelCreateRequest {
    private String destination;
    private String location;
    private String duration;
    private String price;
    private List<TravelOption> travelOptions;
    private TravelDetails travelDetails ;
    private List<Program> programs;
}
