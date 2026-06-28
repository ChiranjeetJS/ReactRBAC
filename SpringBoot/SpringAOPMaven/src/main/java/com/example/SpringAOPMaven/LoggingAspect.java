package com.example.SpringAOPMaven;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class LoggingAspect {

    Logger logger = LoggerFactory.getLogger(LoggingAspect.class);
    @Before(value = "execution(* com.example.SpringAOPMaven.AOPService.getServiceResponse())")
    public void logBefore()
    {
        System.out.println("Logging called before method execution ....");
    }

    @Around(value = "execution(* com.example.SpringAOPMaven.AOPService.getServiceResponse())")
    public void logAfter()
    {
        System.out.println("Logging called after and before  execution ....");
    }



    @Around(value = "execution(* com.example.SpringAOPMaven.AOPService.addUser(..))")
    public Object logUser(ProceedingJoinPoint joinPoint) throws Throwable {
        System.out.println("logging called on addUser");

        String methodName = joinPoint.getSignature().getName();
        String className = joinPoint.getTarget().getClass().toString();
        Object[] args = joinPoint.getArgs();
        String argsString = new ObjectMapper().writeValueAsString(args);
        logger.info(className +" "+methodName+" "+argsString);
        Object object = joinPoint.proceed();
        String resp = new ObjectMapper().writeValueAsString(object);
       logger.info(className +" "+methodName+" "+resp);

        return null;


    }
}
