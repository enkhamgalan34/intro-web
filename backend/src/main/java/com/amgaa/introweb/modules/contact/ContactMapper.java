package com.amgaa.introweb.modules.contact;

import com.amgaa.introweb.common.dto.PageRequest;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface ContactMapper {

    int insert(ContactModel contact);

    List<ContactModel> findList(@Param("req") PageRequest req, @Param("orderBy") String orderBy);

    long countList();

    int markRead(@Param("seq") Long seq);
}
