package com.amgaa.introweb.common.model;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

/**
 * Shared audit fields for all entities, mirroring the t_* table convention:
 * created_at, created_by, modified_at, modified_by, del_yn.
 */
@Getter
@Setter
public abstract class BaseModel {
    private LocalDateTime createdAt;
    private String createdBy;
    private LocalDateTime modifiedAt;
    private String modifiedBy;
    private String delYn = "N";
}
