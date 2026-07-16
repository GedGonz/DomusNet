package com.domus.net;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

import io.github.cdimascio.dotenv.Dotenv;

@EnableScheduling
@SpringBootApplication
public class DomusNetApplication {

	public static void main(String[] args) {
		// Spring no lee .env por sí solo: dotenv carga ./.env o, si no existe, /.env del classpath (resources).
		Dotenv.configure()
				.ignoreIfMissing()
				.systemProperties()
				.load();
		SpringApplication.run(DomusNetApplication.class, args);
	}

}
