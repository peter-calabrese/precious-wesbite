package dev.calabrees.anni.controller;

import dev.calabrees.anni.dto.ImageUpload;
import dev.calabrees.anni.model.MetadataModel;
import dev.calabrees.anni.service.ImageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/images")
@RequiredArgsConstructor
public class ImageController {
    private final ImageService imageService;


    @GetMapping
    public ResponseEntity<List<MetadataModel>> getImage() {
        return ResponseEntity.ok(imageService.getImages());
    }

    @GetMapping("/presigned-url/{imageKey}")
    public ResponseEntity<Map<String, String>> getPresignedUrl(
            @PathVariable String imageKey
    ) {
        return ResponseEntity.ok().body(imageService.getPresignedUrl(imageKey));
    }

    @PostMapping(value = "", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> upload(
            @RequestPart("file") MultipartFile file,
            @RequestPart("meta") ImageUpload meta
    ) {
        try {
            imageService.uploadImageData(file, meta);
            return ResponseEntity.ok().build();
        }catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PostMapping(value = "/multiple", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> multipleUpload(
            @RequestPart("files") List<MultipartFile> files,
            @RequestPart("meta") List<ImageUpload> metas
    ) {
        try{
            imageService.batchUpload(files,metas);
            return ResponseEntity.ok().build();

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
        }
    }

}
