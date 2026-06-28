package com.example.SpringAOPMaven;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class AOPService {

    @Autowired
    UserRepository userRepository;

    @Value("${server.port}")
    private int port;

    public String getServiceResponse(){
        return "Service up and running on "+port;
    }

    public User addUser(User user){
        User addedUser = userRepository.save(user);
        return user;
    }
}
