package com.domus.net.web.security.config;


import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;
import java.util.List;

@Configuration
public class CorsConfig {

	@Value("${cors.allowed-origins}")
	private String AllowedOrigin;
	@Value("${cors.allowed-methods}")
	private String AllowedMethod;
	@Bean
	CorsConfigurationSource corsConfigurationSource(){

		CorsConfiguration corsConfiguration =new CorsConfiguration();

		corsConfiguration.setAllowedOrigins(
				Arrays.stream(AllowedOrigin.split("[;,]"))
						.map(String::trim)
						.filter(s -> !s.isEmpty())
						.toList());
		corsConfiguration.setAllowedMethods(Arrays.stream(AllowedMethod.split(",")).toList());
		corsConfiguration.setAllowedHeaders(List.of("*"));
		corsConfiguration.setAllowCredentials(true); // Permitir credenciales (cookies)

		UrlBasedCorsConfigurationSource source =new UrlBasedCorsConfigurationSource();
		source.registerCorsConfiguration("/**", corsConfiguration);

		return source;
	}
}
