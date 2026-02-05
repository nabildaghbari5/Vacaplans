package com.vacaplans.mapper;

import com.vacaplans.DTO.travelDTO.MediaDTO;
import com.vacaplans.file.FileUtils;
import com.vacaplans.model.Media;
import com.vacaplans.model.Travel;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper()
public interface MediaMapper extends BaseMapper<MediaDTO, Media>  {
    @Override
    @Mapping(target = "url", expression = "java(mapPicture(entity.getUrl()))")
    MediaDTO toDTO(Media entity);


    default byte[] mapPicture(String path) {
        if (path == null) {
            return null;
        }
        return FileUtils.readFileFromLocation(path);
    }

    // Conversion byte[] -> String (exemple : sauvegarde et retourne chemin)
    default String mapPicture(byte[] bytes) {
        if (bytes == null) {
            return null;
        }
        // Ici tu pourrais sauvegarder le fichier et retourner son chemin
        // Pour l'exemple on met juste un placeholder
        return "/";
    }
}
