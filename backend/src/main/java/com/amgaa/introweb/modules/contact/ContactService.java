package com.amgaa.introweb.modules.contact;

import com.amgaa.introweb.common.dto.PageRequest;
import com.amgaa.introweb.common.dto.PageResponse;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional
public class ContactService {

    private final ContactMapper contactMapper;

    public ContactService(ContactMapper contactMapper) {
        this.contactMapper = contactMapper;
    }

    /** Public: store a new lead from the contact form. */
    public ContactModel submit(ContactModel contact) {
        LocalDateTime now = LocalDateTime.now();
        contact.setReadYn("N");
        contact.setCreatedAt(now);
        contact.setCreatedBy(contact.getEmail());
        contact.setModifiedAt(now);
        contact.setModifiedBy(contact.getEmail());
        contact.setDelYn("N");
        contactMapper.insert(contact);
        // TODO (phase 2): send email notification (Resend/SMTP) to the site owner.
        return contact;
    }

    @Transactional(readOnly = true)
    public PageResponse<ContactModel> getList(PageRequest req) {
        String orderBy = req.getOrderBy("created_at");
        List<ContactModel> content = contactMapper.findList(req, orderBy);
        long total = contactMapper.countList();
        return PageResponse.of(content, req, total);
    }

    public void markRead(Long seq) {
        contactMapper.markRead(seq);
    }
}
