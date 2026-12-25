package com.brightpath.platform.ai;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Locale;
import java.util.Set;

@Component
public class AiImageValidator {

    private static final Set<String> ALLOWED_MIME_TYPES = Set.of(
            "image/jpeg",
            "image/jpg",
            "image/png"
    );

    private final AiProperties properties;

    public AiImageValidator(AiProperties properties) {
        this.properties = properties;
    }

    public record ValidatedImage(byte[] bytes, String mimeType) {}

    public ValidatedImage validate(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new AiServiceException(HttpStatus.BAD_REQUEST, "IMAGE_EMPTY",
                    "Please select or capture a JPG, JPEG, or PNG image first.");
        }

        long maxBytes = properties.getMaxImageBytes();
        if (file.getSize() > maxBytes) {
            long maxMb = Math.max(1, maxBytes / (1024L * 1024L));
            throw new AiServiceException(HttpStatus.PAYLOAD_TOO_LARGE, "IMAGE_TOO_LARGE",
                    "Image is too large. Please upload a JPG or PNG under " + maxMb + " MB.");
        }

        String rawContentType = file.getContentType();
        String contentType = rawContentType == null ? "" : rawContentType.toLowerCase(Locale.ROOT).trim();
        if (!ALLOWED_MIME_TYPES.contains(contentType)) {
            throw new AiServiceException(HttpStatus.BAD_REQUEST, "UNSUPPORTED_IMAGE_TYPE",
                    "Only JPG, JPEG, and PNG images are supported.");
        }

        byte[] bytes;
        try {
            bytes = file.getBytes();
        } catch (IOException ex) {
            throw new AiServiceException(HttpStatus.BAD_REQUEST, "IMAGE_READ_FAILED",
                    "Could not read the uploaded image. Please try another file.");
        }

        if (bytes.length == 0 || bytes.length > maxBytes) {
            throw new AiServiceException(HttpStatus.BAD_REQUEST, "IMAGE_INVALID_SIZE",
                    "Image size must be between 1 byte and 5 MB.");
        }

        String detectedMime = detectMimeFromMagicBytes(bytes);
        if (detectedMime == null) {
            throw new AiServiceException(HttpStatus.BAD_REQUEST, "INVALID_IMAGE_SIGNATURE",
                    "The uploaded file does not look like a valid JPG or PNG image.");
        }

        return new ValidatedImage(bytes, detectedMime);
    }

    private String detectMimeFromMagicBytes(byte[] b) {
        if (b.length >= 3 && (b[0] & 0xFF) == 0xFF && (b[1] & 0xFF) == 0xD8 && (b[2] & 0xFF) == 0xFF) {
            return "image/jpeg";
        }
        if (b.length >= 8
                && (b[0] & 0xFF) == 0x89
                && b[1] == 0x50
                && b[2] == 0x4E
                && b[3] == 0x47
                && b[4] == 0x0D
                && b[5] == 0x0A
                && b[6] == 0x1A
                && b[7] == 0x0A) {
            return "image/png";
        }
        return null;
    }
}
