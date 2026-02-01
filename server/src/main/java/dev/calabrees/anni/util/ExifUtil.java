package dev.calabrees.anni.util;

import com.drew.imaging.ImageMetadataReader;
import com.drew.metadata.Metadata;
import com.drew.metadata.exif.ExifIFD0Directory;
import com.drew.metadata.exif.ExifSubIFDDirectory;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.InputStream;
import java.time.Instant;
import java.util.Date;
import java.util.Optional;

public class ExifUtil {



    public Instant getPhotoDate(MultipartFile file) {
        // 1. Check if file is empty
        if (file.isEmpty()) {
            return null;
        }

        try (InputStream inputStream = file.getInputStream()) {

            // 2. Read metadata from the InputStream
            // passing file.getSize() helps the reader optimize buffering
            Metadata metadata = ImageMetadataReader.readMetadata(inputStream, file.getSize());

            // 3. Try ExifSubIFDDirectory (The standard place for "Date Taken")
            ExifSubIFDDirectory subIfd = metadata.getFirstDirectoryOfType(ExifSubIFDDirectory.class);
            if (subIfd != null) {
                Date dateOriginal = subIfd.getDateOriginal();
                if (dateOriginal != null) {
                    return dateOriginal.toInstant();
                }
            }

            // 4. Fallback: Try ExifIFD0Directory (Sometimes holds "Date/Time")
            ExifIFD0Directory ifd0 = metadata.getFirstDirectoryOfType(ExifIFD0Directory.class);
            if (ifd0 != null) {
                Date date = ifd0.getDate(ExifIFD0Directory.TAG_DATETIME);
                if (date != null) {
                    return date.toInstant();
                }
            }

        } catch (Exception e) {
            // Handle IOException or ImageProcessingException
            System.err.println("Could not read metadata: " + e.getMessage());
        }

        return Instant.now(); // Return null if no date found
    }
    public Instant getDate(MultipartFile file) {
        try (InputStream in = file.getInputStream()) {
            Metadata metadata = ImageMetadataReader.readMetadata(in);

            ExifSubIFDDirectory subIfd = metadata.getFirstDirectoryOfType(ExifSubIFDDirectory.class);
            System.out.println(subIfd.getDateOriginal().toInstant());
           return subIfd.getDateOriginal().toInstant();
//
//            return Optional.ofNullable(subIfd)
//                    .map(ExifSubIFDDirectory::getDateOriginal)
//                    .map(Date::toInstant)
//                    .orElse(null);


        } catch (Exception e) {
           throw new RuntimeException(e);
        }
    }

    public ImageSize getDimensions(MultipartFile file) {
        try (InputStream in = file.getInputStream()) {
            Metadata metadata = ImageMetadataReader.readMetadata(in);

            ExifSubIFDDirectory subIfd = metadata.getFirstDirectoryOfType(ExifSubIFDDirectory.class);

            if (subIfd == null) return null;

            Integer width = subIfd.getInteger(ExifSubIFDDirectory.TAG_EXIF_IMAGE_WIDTH);
            Integer height = subIfd.getInteger(ExifSubIFDDirectory.TAG_EXIF_IMAGE_HEIGHT);

            return new ImageSize(width, height);

        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }



    public record ImageSize(int width, int height) {
    }
}


