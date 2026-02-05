package com.vacaplans.service.serviceImpl;

import com.vacaplans.DTO.HeroDTO;
import com.vacaplans.DTO.HeroRequest;
import com.vacaplans.file.FileStorageService;
import com.vacaplans.file.FileUtils;
import com.vacaplans.model.Hero;
import com.vacaplans.repository.HeroRepository;
import com.vacaplans.service.HeroService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class HeroServiceImpl implements HeroService {
    private final HeroRepository heroRepository ;
    private final FileStorageService fileStorageService ;

    @Override
    public Hero add(HeroRequest request, MultipartFile image) {
        Hero hero = new Hero();
        hero.setTitle(request.getTitle());
        hero.setSubtitle(request.getSubtitle());

        String uploadImage=null;
        if(image!=null){
            uploadImage= fileStorageService.saveFile(image , "Hero");
        }
        hero.setImage(uploadImage);
        return heroRepository.save(hero);
    }

    @Override
    public List<HeroDTO> findAllHero() {
        return heroRepository.findAll()
                .stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    private HeroDTO mapToDto (Hero hero){
        HeroDTO dto = new HeroDTO();
        dto.setId(hero.getId());
        dto.setTitle(hero.getTitle());
        dto.setSubtitle(hero.getSubtitle());
        dto.setImage(FileUtils.readFileFromLocation(hero.getImage()));
        return dto;
    }

}
