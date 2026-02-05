package com.vacaplans.mapper;

import com.vacaplans.DTO.travelDTO.TravelDTO;
import com.vacaplans.file.FileUtils;
import com.vacaplans.model.Travel;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper()
public interface TravelMapper extends BaseMapper<TravelDTO, Travel> {

    @Override
    @Mapping(target = "pictureCover", expression = "java(mapPicture(entity.getPictureCover()))")
    TravelDTO toDTO(Travel entity);
    default byte[] mapPicture(String path) {
        if (path == null) {
            return null;
        }
        return FileUtils.readFileFromLocation(path);
    }

    default String mapPicture(byte[] bytes) {
        if (bytes == null) {
            return null;
        }
        return "/";
    }
}
