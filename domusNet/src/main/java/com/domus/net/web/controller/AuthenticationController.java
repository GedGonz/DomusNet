package com.domus.net.web.controller;


import com.domus.net.web.model.AuthCreateUser;
import com.domus.net.web.model.AuthLoginRequest;
import com.domus.net.web.model.AuthResponse;
import com.domus.net.web.security.UserDetailService;
import com.domus.net.web.utils.ApiResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
public class AuthenticationController {

	private final UserDetailService userDetailService;

	public AuthenticationController(UserDetailService userDetailService){
		this.userDetailService=userDetailService;
	}

	@PostMapping("/login")
	public ResponseEntity<ApiResponse<AuthResponse>> login(@RequestBody @Validated AuthLoginRequest userRequest){
		var apiResponse = new ApiResponse<>(HttpStatus.OK.value(), "", this.userDetailService.loginUser(userRequest));
		return new ResponseEntity<>(apiResponse, HttpStatus.OK);
	}

	@PostMapping("/signup")
	public ResponseEntity<ApiResponse<AuthResponse>> register(@RequestBody @Validated AuthCreateUser authCreateUser){
		var apiResponse = new ApiResponse<>(HttpStatus.OK.value(), "", this.userDetailService.createUser(authCreateUser));
		return new ResponseEntity<>(apiResponse, HttpStatus.CREATED);
	}
}
