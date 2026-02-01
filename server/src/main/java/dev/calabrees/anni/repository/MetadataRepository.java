package dev.calabrees.anni.repository;

import dev.calabrees.anni.model.MetadataModel;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MetadataRepository extends JpaRepository<MetadataModel, Long> {
}
