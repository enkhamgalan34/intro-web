package com.amgaa.introweb.modules.service;

import com.amgaa.introweb.common.dto.ApiResponse;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class ServiceController {

    private final ServiceService serviceService;

    public ServiceController(ServiceService serviceService) {
        this.serviceService = serviceService;
    }

    @GetMapping("/web/service/list")
    public ApiResponse<List<ServiceModel>> list() {
        return ApiResponse.ok(serviceService.getAll());
    }

    @PostMapping("/web/admin/service")
    public ApiResponse<ServiceModel> create(@RequestBody ServiceModel body, HttpServletRequest req) {
        return ApiResponse.ok(serviceService.create(body, adminUser(req)), "Created");
    }

    @PutMapping("/web/admin/service/{seq}")
    public ApiResponse<ServiceModel> update(@PathVariable Long seq, @RequestBody ServiceModel body,
                                            HttpServletRequest req) {
        return ApiResponse.ok(serviceService.update(seq, body, adminUser(req)), "Updated");
    }

    @DeleteMapping("/web/admin/service/{seq}")
    public ApiResponse<Void> delete(@PathVariable Long seq, HttpServletRequest req) {
        serviceService.delete(seq, adminUser(req));
        return ApiResponse.ok(null, "Deleted");
    }

    private String adminUser(HttpServletRequest req) {
        Object u = req.getAttribute("adminUser");
        return u != null ? u.toString() : "system";
    }
}
