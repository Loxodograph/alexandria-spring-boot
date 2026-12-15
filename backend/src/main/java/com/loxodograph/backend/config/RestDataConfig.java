package com.loxodograph.backend.config;

import com.loxodograph.backend.entities.*;
//import org.springframework.boot.data.autoconfigure.metrics.DataMetricsProperties;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.rest.core.config.RepositoryRestConfiguration;
import org.springframework.data.rest.webmvc.config.RepositoryRestConfigurer;
import org.springframework.web.servlet.config.annotation.CorsRegistry;

@Configuration
public class RestDataConfig implements RepositoryRestConfigurer {
    /**
     * This method exposes standard rest api end points for the following classes:
     * Book
     * Publisher
     * Author
     * <p>
     * Set page configuration parameters
     *
     * @param config
     * @param cors
     */
    @Override
    public void configureRepositoryRestConfiguration(RepositoryRestConfiguration config, CorsRegistry cors) {
        config.exposeIdsFor(Book.class);
        config.exposeIdsFor(Publisher.class);
        config.exposeIdsFor(Author.class);

        config.setDefaultPageSize(Integer.MAX_VALUE);
        config.setMaxPageSize(Integer.MAX_VALUE);


    }
}
