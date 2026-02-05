package com.vacaplans.service.serviceImpl;

import com.vacaplans.DTO.travelDTO.*;
import com.vacaplans.exception.NotFoundException;
import com.vacaplans.file.FileStorageService;
import com.vacaplans.mapper.MediaMapper;
import com.vacaplans.mapper.ProgramMapper;
import com.vacaplans.mapper.TravelMapper;
import com.vacaplans.model.Media;
import com.vacaplans.model.Program;
import com.vacaplans.model.Travel;
import com.vacaplans.repository.TravelRepository;
import com.vacaplans.service.TravelService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class TravrlServiceImpl  implements TravelService {

     private final TravelRepository travelRepository ;
     private final TravelMapper travelMapper ;
     private final MediaMapper mediaMapper;
     private final ProgramMapper programMapper ;
     private final FileStorageService  fileStorageService ;


    @Override
    public TravelDTO save(TravelCreateRequest request, MultipartFile pictureCover, List<MultipartFile> medias) {
        Travel travel = new Travel();
        travel.setDestination(request.getDestination());
        travel.setLocation(request.getLocation());
        travel.setDuration(request.getDuration());
        travel.setPrice(request.getPrice());
        travel.setTravelOptions(request.getTravelOptions());

        //cover
        if(pictureCover !=null && !pictureCover.isEmpty()){
          String coverPath = fileStorageService.saveFile(pictureCover , "Travel");
          travel.setPictureCover(coverPath);
        }

        // medias (image , vidéos )
        if(medias != null && !medias.isEmpty()){
           List<Media>  mediaEntities = new ArrayList<>();
           for(MultipartFile file :medias){
              String mediaPath = fileStorageService.saveFile(file , "Media");
               Media media = new Media();
               media.setUrl(mediaPath);
               media.setTravel(travel);
               mediaEntities.add(media);
           }
           travel.setMedias(mediaEntities);
        }

        // travel details
        if(request.getTravelDetails()!=null){
           travel.setTravelDetails(request.getTravelDetails());
        }

        // Programs
        if(request.getPrograms()!=null){
          request.getPrograms().forEach(p -> p.setTravel(travel));
          travel.setProgram(request.getPrograms());
        }

        Travel saveTravel = travelRepository.save(travel);
        return travelMapper.toDTO(saveTravel);
    }

    @Override
    public TravelDetailResponse findDetailTravel(Integer id) {
        Travel travel = travelRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Travel not found"));

        // Mapping vers DTO de détail
        TravelDetailResponse response = new TravelDetailResponse();
        response.setId(travel.getId());
        response.setDestination(travel.getDestination());
        response.setLocation(travel.getLocation());
        response.setDuration(travel.getDuration());
        response.setPrice(travel.getPrice());
        response.setTravelOptions(travel.getTravelOptions());
        response.setTravelDetails(travel.getTravelDetails());
        // ✅ mapping avec boucle for
        List<MediaDTO> mediaDTOS = new ArrayList<>();
        for(Media media:travel.getMedias()){
            mediaDTOS.add(mediaMapper.toDTO(media));
        }
        response.setMedias(mediaDTOS);
        // ✅ mapping program avec boucle for
        List<ProgramDTO> programDTOS = new ArrayList<>();
        for(Program program: travel.getProgram()){
           programDTOS.add(programMapper.toDTO(program));
        }
        response.setPrograms(programDTOS);
        return response;
    }

    @Override
    public TravelDTO toggleFavorite(Integer id) {
        Travel travel = travelRepository.findById(id)
                .orElseThrow(()-> new IllegalArgumentException("travel not found "+ id));
        travel.setFavorite(!travel.isFavorite());
        return travelMapper.toDTO(travelRepository.save(travel));
    }

    @Override
    public List<TravelDTO> getTop4Favorites() {

        return travelRepository.findTop4Favorites()
                .stream()
                .limit(4)
                .map(travelMapper::toDTO)
                .collect(Collectors.toList());
    }


    @Override
    public TravelDTO create(TravelDTO dto) {
        return null;
    }

    @Override
    public TravelDTO update(Integer id, TravelDTO dto) throws NotFoundException {
       Travel entity = travelRepository.findById(id)
               .orElseThrow(()-> new IllegalArgumentException("travel not found by id " + id));
        travelMapper.partialUpdate(entity , dto);
        return travelMapper.toDTO(travelRepository.save(entity));
    }

    @Override
    public TravelDTO findById(Integer id) throws NotFoundException {
        Travel entity = travelRepository.findById(id)
                .orElseThrow(()-> new IllegalArgumentException("travel not found by id  " + id));
        return travelMapper.toDTO(entity);
    }

    @Override
    public List<TravelDTO> findAll() {
        return null;
    }

    @Override
    public Page<TravelDTO> findPage(int pageSize, int pageNumber) {
       Pageable page = PageRequest.of(pageNumber,pageSize);
       return travelRepository.findAll(page)
                .map(travelMapper::toDTO);
    }

    @Override
    public void delete(Integer id) throws NotFoundException {
      if(!travelRepository.existsById(id))
           throw new IllegalArgumentException("travel not found by id " + id )  ;
      travelRepository.deleteById(id);
    }


}
