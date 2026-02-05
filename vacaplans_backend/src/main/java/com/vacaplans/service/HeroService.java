package com.vacaplans.service;

import com.vacaplans.DTO.HeroDTO;
import com.vacaplans.DTO.HeroRequest;
import com.vacaplans.model.Hero;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface HeroService {
    Hero add(HeroRequest request, MultipartFile image);

    List<HeroDTO> findAllHero();
}
