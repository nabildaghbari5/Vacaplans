package com.vacaplans.DTO;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class MenuRequest {
    @NotBlank
    private String title;

    @NotBlank
    private String description;

    @NotBlank
    private String ctaText;

    @NotBlank
    private String ctaLink;

    private List<NavItemRequest> navItems;
}
