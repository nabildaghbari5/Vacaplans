package com.vacaplans.model.footer;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.SuperBuilder;

import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@SuperBuilder
@AllArgsConstructor
@NoArgsConstructor
@Entity
public class FooterBottom {

    @Id
    private Integer id = 1;

    @Column(length = 2000)
    private String acknowledgementText;

    @OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)
    private List<LegalLink> legalLinks = new ArrayList<>();
}
