package com.vacaplans.repository;

import com.vacaplans.model.footer.FooterColumn;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FooterColumnRepository extends JpaRepository<FooterColumn, Integer> {

}
