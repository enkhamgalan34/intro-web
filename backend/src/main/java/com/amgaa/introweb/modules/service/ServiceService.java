package com.amgaa.introweb.modules.service;

import com.amgaa.introweb.common.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional
public class ServiceService {

    private final ServiceMapper serviceMapper;

    public ServiceService(ServiceMapper serviceMapper) {
        this.serviceMapper = serviceMapper;
    }

    @Transactional(readOnly = true)
    public List<ServiceModel> getAll() {
        return serviceMapper.findAll();
    }

    public ServiceModel create(ServiceModel service, String adminUser) {
        LocalDateTime now = LocalDateTime.now();
        service.setCreatedAt(now);
        service.setCreatedBy(adminUser);
        service.setModifiedAt(now);
        service.setModifiedBy(adminUser);
        service.setDelYn("N");
        serviceMapper.insert(service);
        return service;
    }

    public ServiceModel update(Long seq, ServiceModel patch, String adminUser) {
        ServiceModel existing = serviceMapper.findBySeq(seq);
        if (existing == null) {
            throw new ResourceNotFoundException("Service not found: " + seq);
        }
        patch.setSeq(seq);
        patch.setModifiedAt(LocalDateTime.now());
        patch.setModifiedBy(adminUser);
        serviceMapper.update(patch);
        return serviceMapper.findBySeq(seq);
    }

    public void delete(Long seq, String adminUser) {
        if (serviceMapper.findBySeq(seq) == null) {
            throw new ResourceNotFoundException("Service not found: " + seq);
        }
        serviceMapper.softDelete(seq, adminUser);
    }
}
