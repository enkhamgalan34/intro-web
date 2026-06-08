package com.amgaa.introweb.modules.project;

import com.amgaa.introweb.common.model.BaseModel;
import lombok.Getter;
import lombok.Setter;

/** Portfolio project. `stack` is stored comma-separated (e.g. "Next.js,Spring Boot,MySQL"). */
@Getter
@Setter
public class ProjectModel extends BaseModel {
    private Long seq;
    private String slug;
    private boolean featured;
    private int sortOrder;

    private String titleEn;
    private String titleMn;
    private String summaryEn;
    private String summaryMn;
    private String bodyEn;
    private String bodyMn;

    private String url;
    private String repoUrl;
    private String thumbnail;
    private String domain;
    private String stack;
    private Integer projectYear;
}
