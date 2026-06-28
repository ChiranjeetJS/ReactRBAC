package com.example.SpringAOPMaven;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.AutoConfigureOrder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController("/aop/v1")
public class AOPController {

    @Autowired
    AOPService aopService;

    @GetMapping("/status")
    public String getStaus(){
        return aopService.getServiceResponse();
    }

    @PostMapping("/addUser")
    public User addUser(@RequestBody User user){
        return aopService.addUser(user);
    }
}
