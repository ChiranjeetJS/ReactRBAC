package com.example.SpringAOPMaven;

import org.aspectj.lang.JoinPoint;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.EnableAspectJAutoProxy;

@SpringBootApplication
@EnableAspectJAutoProxy
public class SpringAopMavenApplication {

	public static void main(String[] args) {
		SpringApplication.run(SpringAopMavenApplication.class, args);
	}



}
