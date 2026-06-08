package com.amgaa.introweb.modules.service;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface ServiceMapper {

    List<ServiceModel> findAll();

    ServiceModel findBySeq(@Param("seq") Long seq);

    int insert(ServiceModel service);

    int update(ServiceModel service);

    int softDelete(@Param("seq") Long seq, @Param("modifiedBy") String modifiedBy);
}
