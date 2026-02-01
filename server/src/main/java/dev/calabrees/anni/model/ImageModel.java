package dev.calabrees.anni.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;
import org.hibernate.annotations.CreationTimestamp;

import java.time.Instant;

@Entity
@Setter
@Getter
@Table(schema = "public",name = "photos")
@ToString
public class ImageModel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Instant imageTaken;
    private String imageUrl;

    @CreationTimestamp
    private Instant createdAt;

}
