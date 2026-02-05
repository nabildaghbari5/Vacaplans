package com.vacaplans.mapper;


import com.vacaplans.DTO.travelDTO.ProgramDTO;
import com.vacaplans.model.Program;
import org.mapstruct.Mapper;

@Mapper()
public interface ProgramMapper extends BaseMapper<ProgramDTO, Program> {
}
