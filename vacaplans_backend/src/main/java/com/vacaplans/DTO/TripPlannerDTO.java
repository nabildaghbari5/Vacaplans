package com.vacaplans.DTO;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class TripPlannerDTO {
    private Integer id;
    private String title;
    private String description;
    private String buttonLabel;
    private byte[] image;
}
