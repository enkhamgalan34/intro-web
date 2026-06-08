package com.amgaa.introweb.modules.project;

import com.amgaa.introweb.common.dto.FilterCriteria;
import com.amgaa.introweb.common.dto.PageRequest;
import com.amgaa.introweb.common.dto.PageResponse;
import com.amgaa.introweb.common.exception.BusinessException;
import com.amgaa.introweb.common.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional
public class ProjectService {

    private final ProjectMapper projectMapper;

    public ProjectService(ProjectMapper projectMapper) {
        this.projectMapper = projectMapper;
    }

    @Transactional(readOnly = true)
    public PageResponse<ProjectModel> getList(PageRequest req, FilterCriteria filter) {
        String orderBy = req.getOrderBy("sort_order");
        List<ProjectModel> content = projectMapper.findList(req, filter, orderBy);
        long total = projectMapper.countList(filter);
        return PageResponse.of(content, req, total);
    }

    @Transactional(readOnly = true)
    public ProjectModel getBySlug(String slug) {
        ProjectModel project = projectMapper.findBySlug(slug);
        if (project == null) {
            throw new ResourceNotFoundException("Project not found: " + slug);
        }
        return project;
    }

    public ProjectModel create(ProjectModel project, String adminUser) {
        if (project.getSlug() == null || project.getSlug().isBlank()) {
            throw new BusinessException("SLUG_REQUIRED", "slug is required");
        }
        LocalDateTime now = LocalDateTime.now();
        project.setCreatedAt(now);
        project.setCreatedBy(adminUser);
        project.setModifiedAt(now);
        project.setModifiedBy(adminUser);
        project.setDelYn("N");
        projectMapper.insert(project);
        return project;
    }

    public ProjectModel update(Long seq, ProjectModel patch, String adminUser) {
        ProjectModel existing = projectMapper.findBySeq(seq);
        if (existing == null) {
            throw new ResourceNotFoundException("Project not found: " + seq);
        }
        patch.setSeq(seq);
        patch.setModifiedAt(LocalDateTime.now());
        patch.setModifiedBy(adminUser);
        projectMapper.update(patch);
        return projectMapper.findBySeq(seq);
    }

    public void delete(Long seq, String adminUser) {
        ProjectModel existing = projectMapper.findBySeq(seq);
        if (existing == null) {
            throw new ResourceNotFoundException("Project not found: " + seq);
        }
        projectMapper.softDelete(seq, adminUser);
    }
}
