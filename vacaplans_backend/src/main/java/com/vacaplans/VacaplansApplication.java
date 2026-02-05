package com.vacaplans;

import com.vacaplans.model.User;
import com.vacaplans.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDate;

@SpringBootApplication
public class VacaplansApplication {

	public static void main(String[] args) {
		SpringApplication.run(VacaplansApplication.class, args);
	}
	@Bean
	public CommandLineRunner runner(
			UserRepository userRepository ,
			PasswordEncoder passwordEncoder
	) {
		return args -> {
			// save user admin
			if(!userRepository.findByEmail("n.daghbari@bewisetech.fr").isPresent()){
				userRepository.save(
						User.builder()
								.email("n.daghbari@bewisetech.fr")
								.firstname("Nabil")
								.lastname("Daghbari")
								.password(passwordEncoder.encode("12345678"))
								.role("Admin")
								.accountLocked(false)
								.enabled(true)
								.createdDate(LocalDate.now())
								.build()
				);
			}
		};
	}


}
