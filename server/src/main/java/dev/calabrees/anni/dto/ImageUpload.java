package dev.calabrees.anni.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

import java.time.Instant;


@Getter
@Setter
@ToString
public class ImageUpload {
    private String description;
    private String title;
    private String fileName;
    private Instant imageDate;
}