package com.amgaa.introweb.common.dto;

import lombok.Getter;

import java.util.List;

/** Paged list response. */
@Getter
public class PageResponse<T> {
    private final List<T> content;
    private final int page;
    private final int size;
    private final long totalElements;
    private final int totalPages;

    private PageResponse(List<T> content, int page, int size, long totalElements) {
        this.content = content;
        this.page = page;
        this.size = size;
        this.totalElements = totalElements;
        this.totalPages = size <= 0 ? 0 : (int) Math.ceil((double) totalElements / size);
    }

    public static <T> PageResponse<T> of(List<T> content, PageRequest req, long totalElements) {
        return new PageResponse<>(content, req.getPage(), req.getLimit(), totalElements);
    }
}
