package com.amgaa.introweb.modules.project;

import com.amgaa.introweb.common.dto.FilterCriteria;
import com.amgaa.introweb.common.dto.PageRequest;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

/** MyBatis mapper; SQL lives in resources/mapper/ProjectMapper.xml. */
@Mapper
public interface ProjectMapper {

    List<ProjectModel> findList(@Param("req") PageRequest req,
                                @Param("filter") FilterCriteria filter,
                                @Param("orderBy") String orderBy);

    long countList(@Param("filter") FilterCriteria filter);

    ProjectModel findBySlug(@Param("slug") String slug);

    ProjectModel findBySeq(@Param("seq") Long seq);

    int insert(ProjectModel project);

    int update(ProjectModel project);

    int softDelete(@Param("seq") Long seq, @Param("modifiedBy") String modifiedBy);
}
