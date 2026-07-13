package com.cognizant.apigateway.filter;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

/**
 * LogFilter - Global filter that logs all incoming requests to the API Gateway.
 * Exercise 5 - Mandatory
 *
 * This filter intercepts every request routed through the API Gateway and logs:
 * - The request URI
 * - The HTTP method
 *
 * As per the exercise requirement:
 *   "Implement a global filter which logs all incoming requests."
 */
@Component
public class LogFilter implements GlobalFilter, Ordered {

    private static final Logger logger = LoggerFactory.getLogger(LogFilter.class);

    /**
     * Intercept all requests, log the URI and method, then pass to the next filter.
     */
    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        logger.info("Incoming Request: {} {}", 
                exchange.getRequest().getMethod(),
                exchange.getRequest().getURI());
        return chain.filter(exchange);
    }

    /**
     * Highest precedence so this filter runs first.
     */
    @Override
    public int getOrder() {
        return Ordered.HIGHEST_PRECEDENCE;
    }
}
