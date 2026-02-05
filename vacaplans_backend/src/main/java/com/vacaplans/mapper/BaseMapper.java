package com.vacaplans.mapper;

import org.mapstruct.*;

public interface BaseMapper<DTO , ENTITY> {
      ENTITY  toENTITY(DTO dto);
      @BeanMapping(ignoreByDefault = false)
      DTO toDTO(ENTITY entity);

      @Named("partialUpdate")
      @BeanMapping(nullValuePropertyMappingStrategy =  NullValuePropertyMappingStrategy.IGNORE)
      void partialUpdate(@MappingTarget ENTITY entity ,DTO dto);

}
