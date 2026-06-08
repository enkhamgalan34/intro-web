package com.amgaa.introweb.modules.project;

import com.amgaa.introweb.common.dto.ApiResponse;
import com.amgaa.introweb.common.dto.FilterCriteria;
import com.amgaa.introweb.common.dto.PageRequest;
import com.amgaa.introweb.common.dto.PageResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

/**
 * Public reads under /web/project/*; admin writes under /web/admin/project/*
 * (guarded by JwtAuthFilter).
 */
@RestController
public class ProjectController {

    private final ProjectService projectService;

    public ProjectController(ProjectService projectService) {
        this.projectService = projectService;
    }

    // ----- Public -----

    @GetMapping("/web/project/list")
    public ApiResponse<PageResponse<ProjectModel>> list(PageRequest pageRequest, FilterCriteria filter) {
        return ApiResponse.ok(projectService.getList(pageRequest, filter));
    }

    @GetMapping("/web/project/{slug}")
    public ApiResponse<ProjectModel> detail(@PathVariable String slug) {
        return ApiResponse.ok(projectService.getBySlug(slug));
    }

    // ----- Admin (JWT) -----

    @PostMapping("/web/admin/project")
    public ApiResponse<ProjectModel> create(@Valid @RequestBody ProjectModel body, HttpServletRequest req) {
        return ApiResponse.ok(projectService.create(body, adminUser(req)), "Created");
    }

    @PutMapping("/web/admin/project/{seq}")
    public ApiResponse<ProjectModel> update(@PathVariable Long seq, @RequestBody ProjectModel body,
                                            HttpServletRequest req) {
        return ApiResponse.ok(projectService.update(seq, body, adminUser(req)), "Updated");
    }

    @DeleteMapping("/web/admin/project/{seq}")
    public ApiResponse<Void> delete(@PathVariable Long seq, HttpServletRequest req) {
        projectService.delete(seq, adminUser(req));
        return ApiResponse.ok(null, "Deleted");
    }

    private String adminUser(HttpServletRequest req) {
        Object u = req.getAttribute("adminUser");
        return u != null ? u.toString() : "system";
    }
}
