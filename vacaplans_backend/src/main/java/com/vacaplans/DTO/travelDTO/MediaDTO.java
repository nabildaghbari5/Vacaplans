package com.vacaplans.DTO.travelDTO;

import com.vacaplans.model.Travel;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class MediaDTO {
    private Integer id;
    private byte[] url;
}
