package dev.calabrees.anni.repository;

import dev.calabrees.anni.model.ImageModel;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ImageRepository extends JpaRepository<ImageModel, Long> {
}
