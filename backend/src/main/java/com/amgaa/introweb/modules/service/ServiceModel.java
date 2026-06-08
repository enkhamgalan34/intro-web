package com.amgaa.introweb.modules.service;

import com.amgaa.introweb.common.model.BaseModel;
import lombok.Getter;
import lombok.Setter;

/** A service offered to clients (bilingual). */
@Getter
@Setter
public class ServiceModel extends BaseModel {
    private Long seq;
    private int sortOrder;
    private String icon;          // icon name/key for the frontend
    private String titleEn;
    private String titleMn;
    private String descEn;
    private String descMn;
}
