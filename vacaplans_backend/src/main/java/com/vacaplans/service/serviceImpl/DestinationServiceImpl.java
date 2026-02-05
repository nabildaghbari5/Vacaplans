package com.vacaplans.service.serviceImpl;

import com.vacaplans.DTO.DestinationDTO;
import com.vacaplans.exception.NotFoundException;
import com.vacaplans.file.FileStorageService;
import com.vacaplans.file.FileUtils;
import com.vacaplans.model.Destination;
import com.vacaplans.model.footer.FooterColumn;
import com.vacaplans.repository.DestinationRepository;
import com.vacaplans.service.BaseService;
import com.vacaplans.service.DestinationService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DestinationServiceImpl implements DestinationService {

      private final DestinationRepository destinationRepository ;
      private final FileStorageService fileStorageService ;

    @Override
    public Destination create(Destination dto) {
        return null;
    }
    @Override
    public Destination add(String name, MultipartFile image) {
        Destination destination = new Destination();
        String uploadImage=null;
        if(image!=null){
         uploadImage= fileStorageService.saveFile(image , "Destination");
        }
        destination.setName(name);
        destination.setImage(uploadImage);
        return destinationRepository.save(destination);
    }

    @Override
    public List<DestinationDTO> findDestination() {
        return destinationRepository.findAll()
                .stream()
                .map(this::mapDestination)
                .collect(Collectors.toList());
    }
    private DestinationDTO mapDestination (Destination destination){
       DestinationDTO dto = new DestinationDTO();
       dto.setName(destination.getName());
       dto.setImage(FileUtils.readFileFromLocation(destination.getImage()));
      return dto;
    }

    @Override
    public Destination update(Integer integer, Destination dto) throws NotFoundException {
        return null;
    }

    @Override
    public Destination findById(Integer integer) throws NotFoundException {
        return null;
    }

    @Override
    public List<Destination> findAll() {
        return null;
    }

    @Override
    public Page<Destination> findPage(int pageSize, int pageNumber) {
        return null;
    }

    @Override
    public void delete(Integer integer) throws NotFoundException {

    }


}
