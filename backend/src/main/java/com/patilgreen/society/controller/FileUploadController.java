package com.patilgreen.society.controller;

import com.patilgreen.society.dto.ApiResponse;
import com.patilgreen.society.service.FileStorageService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class FileUploadController {

    private final FileStorageService fileStorageService;

    public FileUploadController(FileStorageService fileStorageService) {
        this.fileStorageService = fileStorageService;
    }

    @PostMapping("/admin/upload")
    public ResponseEntity<ApiResponse> uploadAdminFile(@RequestParam("file") MultipartFile file,
                                                       @RequestParam(defaultValue = "general") String folder) throws Exception {
        String path = fileStorageService.storeFile(file, folder);
        return ResponseEntity.ok(ApiResponse.success("File uploaded", Map.of("path", path)));
    }

    @PostMapping("/owner/upload")
    public ResponseEntity<ApiResponse> uploadOwnerFile(@RequestParam("file") MultipartFile file,
                                                         @RequestParam(defaultValue = "profiles") String folder) throws Exception {
        String path = fileStorageService.storeFile(file, folder);
        return ResponseEntity.ok(ApiResponse.success("File uploaded", Map.of("path", path)));
    }

    @PostMapping("/guard/upload")
    public ResponseEntity<ApiResponse> uploadGuardFile(@RequestParam("file") MultipartFile file,
                                                         @RequestParam(defaultValue = "gatepass") String folder) throws Exception {
        String path = fileStorageService.storeFile(file, folder);
        return ResponseEntity.ok(ApiResponse.success("File uploaded", Map.of("path", path)));
    }
}
