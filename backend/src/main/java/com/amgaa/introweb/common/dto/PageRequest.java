package com.amgaa.introweb.common.dto;

import lombok.Getter;
import lombok.Setter;

/** Pagination + sort request, bound from query params (page, size, sort). */
@Getter
@Setter
public class PageRequest {
    private int page = 1;          // 1-based
    private int size = 10;
    private String sort;           // e.g. "createdAt,desc"

    public int getOffset() {
        return (Math.max(page, 1) - 1) * getLimit();
    }

    public int getLimit() {
        return size <= 0 ? 10 : Math.min(size, 100);
    }

    /** Returns a safe "column direction" clause or a default. */
    public String getOrderBy(String defaultColumn) {
        if (sort == null || sort.isBlank()) {
            return defaultColumn + " DESC";
        }
        String[] parts = sort.split(",");
        String column = parts[0].replaceAll("[^a-zA-Z0-9_]", "");
        String dir = (parts.length > 1 && parts[1].equalsIgnoreCase("asc")) ? "ASC" : "DESC";
        return column.isEmpty() ? defaultColumn + " DESC" : column + " " + dir;
    }
}
