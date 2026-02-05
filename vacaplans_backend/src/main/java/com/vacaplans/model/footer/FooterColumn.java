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
public class FooterColumn {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String title;
    private boolean isNewsletter;

    @Column(length = 1000)
    private String description;

    @OneToMany(mappedBy = "footerColumn", cascade = CascadeType.ALL, orphanRemoval = true , fetch = FetchType.LAZY)
    private List<FooterLink> links = new ArrayList<>();
}
