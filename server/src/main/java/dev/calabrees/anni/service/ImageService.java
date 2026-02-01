package dev.calabrees.anni.service;

import dev.calabrees.anni.dto.ImageUpload;
import dev.calabrees.anni.model.ImageModel;
import dev.calabrees.anni.model.MetadataModel;
import dev.calabrees.anni.repository.ImageRepository;
import dev.calabrees.anni.repository.MetadataRepository;
import lombok.RequiredArgsConstructor;
import net.coobird.thumbnailator.Thumbnails;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.UnsupportedMediaTypeStatusException;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;
import software.amazon.awssdk.services.s3.presigner.S3Presigner;
import software.amazon.awssdk.services.s3.presigner.model.GetObjectPresignRequest;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.time.Duration;
import java.util.*;


@Service
@RequiredArgsConstructor
public class ImageService {
    private final ImageRepository imageRepository;
    private final MetadataRepository metadataRepository;
    private final S3Presigner s3Presigner;
    private final S3Client s3Client;
    private final String bucketName = "anni";

    public List<MetadataModel> getImages() {

        return metadataRepository.findAll(Sort.by(Sort.Direction.ASC
                , "image.imageTaken"));
    }

    public Map<String, String> getPresignedUrl(String imageKey) {

        GetObjectPresignRequest presignRequest = GetObjectPresignRequest.builder()
                .signatureDuration(Duration.ofMinutes(15))
                .getObjectRequest(req -> req
                        .bucket(bucketName)
                        .key("images/" + imageKey)
                )
                .build();

        String url = s3Presigner.presignGetObject(presignRequest).url().toString();

        return Map.of("url", url);
    }

    public void uploadImageData(MultipartFile clientFile, ImageUpload image) throws Exception {
        MetadataModel metadataModel = new MetadataModel();
        ImageModel imageModel = new ImageModel();

        ProcessedImage file = convertToJpegHeight800(clientFile);


        String contentType = Optional.ofNullable(file.contentType)
                .orElseThrow(() -> new UnsupportedMediaTypeStatusException("Content-Type is unknown"));


        String folder = "images";
        String key = String.format("%s/%s", folder, image.getFileName());

        PutObjectRequest req = PutObjectRequest.builder()
                .bucket(bucketName)
                .key(key)
                .contentType(contentType)
                .build();
        s3Client.putObject(req, RequestBody.fromBytes(file.bytes()));

        imageModel.setImageTaken(image.getImageDate());
        imageModel.setImageUrl(image.getFileName());
        imageRepository.save(imageModel);
        metadataModel.setImage(imageModel);
        metadataModel.setDescription(image.getDescription());
        metadataModel.setTitle(image.getTitle());
        try {
            metadataRepository.save(metadataModel);
        } catch (Exception e) {
            throw new Exception(e.getMessage());
        }

    }

    public void batchUpload(List<MultipartFile> files, List<ImageUpload> imageUploads) throws Exception {
        try {
            List<ImageModel> imageModels = new ArrayList<>();
            List<MetadataModel> metadataModels = new ArrayList<>();

            // Process and upload to S3, build entities
            for (int i = 0; i < files.size(); i++) {
                MultipartFile clientFile = files.get(i);
                ImageUpload image = imageUploads.get(i);

                ProcessedImage file = convertToJpegHeight800(clientFile);

                String contentType = Optional.ofNullable(file.contentType)
                        .orElseThrow(() -> new UnsupportedMediaTypeStatusException("Content-Type is unknown"));

                String key = String.format("images/%s", image.getFileName());

                PutObjectRequest req = PutObjectRequest.builder()
                        .bucket(bucketName)
                        .key(key)
                        .contentType(contentType)
                        .build();
                s3Client.putObject(req, RequestBody.fromBytes(file.bytes()));

                ImageModel imageModel = new ImageModel();
                imageModel.setImageTaken(image.getImageDate());
                imageModel.setImageUrl(image.getFileName());
                imageModels.add(imageModel);
            }

            // Batch save images first (need IDs for metadata FK)
            imageRepository.saveAll(imageModels);

            // Now build metadata with the saved image references
            for (int i = 0; i < imageModels.size(); i++) {
                MetadataModel metadataModel = new MetadataModel();
                metadataModel.setImage(imageModels.get(i));
                metadataModel.setTitle(imageUploads.get(i).getTitle());
                metadataModel.setDescription(imageUploads.get(i).getDescription());
                metadataModels.add(metadataModel);
            }

            metadataRepository.saveAll(metadataModels);
        } catch (Exception e) {
            throw new Exception(e.getMessage());

        }
    }

    private ProcessedImage convertToJpegHeight800(MultipartFile file) throws IOException {

        try (InputStream in = file.getInputStream();
             ByteArrayOutputStream out = new ByteArrayOutputStream()) {

            Thumbnails.of(in)
                    .height(800)              // ✅ height fixed
                    .keepAspectRatio(true)    // ✅ auto-scale width
                    .outputQuality(0.85f)     // optional compression (0–1)
                    .toOutputStream(out);

            byte[] bytes = out.toByteArray();

            return new ProcessedImage(
                    bytes,
                    file.getOriginalFilename(),
                    file.getContentType(),
                    bytes.length
            );


        }
    }

    public record ProcessedImage(
            byte[] bytes,
            String filename,
            String contentType,
            long size
    ) {
    }

}
