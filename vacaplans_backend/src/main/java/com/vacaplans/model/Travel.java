package com.vacaplans.model;


import com.vacaplans.model.travelDetails.TravelDetails;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class Travel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id ;
    private String destination;
    private String location;
    private String duration;
    private String price;
    private boolean favorite=false;
    private String pictureCover;
    @ElementCollection
    @CollectionTable(
            name = "travel_option",
            joinColumns = @JoinColumn(name = "travel_id")
    )
    private List<TravelOption> travelOptions;


    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name="travelDetail_id" , referencedColumnName = "id")
    private TravelDetails travelDetails ;

    @OneToMany(mappedBy = "travel", cascade = CascadeType.ALL, orphanRemoval = true , fetch = FetchType.LAZY)
    private List<Media> medias = new ArrayList<>();

    @OneToMany(mappedBy = "travel" , cascade = CascadeType.ALL , orphanRemoval = true)
    private List<Program> program = new ArrayList<>();
}
