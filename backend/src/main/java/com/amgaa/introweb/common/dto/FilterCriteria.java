package com.amgaa.introweb.common.dto;

import lombok.Getter;
import lombok.Setter;

/** Common list filters, bound from query params. */
@Getter
@Setter
public class FilterCriteria {
    private String keyword;
    private String domain;
    private String status;
    private String dateFrom;
    private String dateTo;
}
