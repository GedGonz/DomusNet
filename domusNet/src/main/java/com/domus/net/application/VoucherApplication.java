package com.domus.net.application;

import com.domus.net.application.anotation.Application;
import com.domus.net.domain.dto.VoucherDto;
import com.domus.net.domain.service.FileStorageService;
import com.domus.net.domain.service.UserService;
import com.domus.net.domain.service.VoucherService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;

import java.io.IOException;

@Application
public class VoucherApplication {

	@Value("${cloudinary.folder.voucher.name}")
	private String folder;
	private final VoucherService voucherService;
	private final FileStorageService fileStorageService;
	private final UserService userService;

	public VoucherApplication(VoucherService voucherService, FileStorageService fileStorageService, UserService userService) {
		this.voucherService = voucherService;
		this.fileStorageService = fileStorageService;
		this.userService = userService;
	}

	public VoucherDto findById(Long id){
		return voucherService.findById(id);
	}

	public boolean exist(Long id){
		return voucherService.exist(id);
	}

	public boolean existNumReference(String numRef){
		return voucherService.existNumReference(numRef);
	}

	public Page<VoucherDto> getAll(Pageable pageable){
		return voucherService.getAll(pageable);
	}

	public VoucherDto save(VoucherDto voucherDto) throws IOException {
		if (voucherDto.getUser() == null) {
			var authentication = SecurityContextHolder.getContext().getAuthentication();
			if (authentication != null && authentication.getName() != null) {
				var currentUser = userService.getByUsername(authentication.getName());
				voucherDto.setUser(currentUser);
			}
		}

		var hasNewFile = voucherDto.getResourceFile() != null && !voucherDto.getResourceFile().isEmpty();
		String currentPhoto = null;

		if (voucherDto.getId()!=null && voucherDto.getId() > 0) {
			var voucherFounded = findById(voucherDto.getId());
			currentPhoto = voucherFounded.getPhoto();
			if (hasNewFile && currentPhoto != null && !currentPhoto.isBlank()) {
				fileStorageService.deleteFile(currentPhoto, folder);
			}
			voucherService.revertAccountsReceivable(voucherDto.getId());
			voucherDto.setId(null);
		}

		if (hasNewFile) {
			String urlSource = fileStorageService.uploadFile(voucherDto.getResourceFile(),folder);
			voucherDto.setPhoto(urlSource);
		} else if (currentPhoto != null && !currentPhoto.isBlank()) {
			// Preserve existing photo on update when no new file is provided.
			voucherDto.setPhoto(currentPhoto);
		} else {
			// DB constraint: photo cannot be null.
			voucherDto.setPhoto("");
		}

		return voucherService.save(voucherDto);
	}

	public void delete(Long id){
		voucherService.delete(id);
	}

	public String revertAccountsReceivable(Long voucherId) {
		return voucherService.revertAccountsReceivable(voucherId);
	}
}
