package dev.calabrees.anni.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;

import java.time.Instant;


@Entity
@Table(schema = "public",name = "metadata")
@Setter
@Getter
public class MetadataModel {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String description;

    @CreationTimestamp
    private Instant createdAt;

    @OneToOne
    @JoinColumn(name = "photo_id", referencedColumnName = "id")
    private ImageModel image;
}
