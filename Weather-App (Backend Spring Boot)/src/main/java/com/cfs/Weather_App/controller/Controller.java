package com.cfs.Weather_App.controller;

import com.cfs.Weather_App.dto.Root;
import com.cfs.Weather_App.dto.WeatherForecast;
import com.cfs.Weather_App.dto.WeatherResponse;
import com.cfs.Weather_App.service.WeatherService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.CrossOrigin;

/**
 * REST controller for handling weather-related HTTP requests.
 */
@RestController
@RequestMapping("/weather") // Base URL path for all endpoints in this controller
@CrossOrigin(origins = "*") // Allows cross-origin requests from any domain
public class Controller {

    // Injects the WeatherService dependency to handle business logic
    @Autowired
    private WeatherService service;

    /**
     * Test endpoint to check weather service connectivity.
     * Example URL: GET /weather/London
     *
     * @param city the name of the city passed in the URL path
     * @return a test response string from the weather service
     */
    @GetMapping("/{city}")
    public String getWeatherData(@PathVariable String city) {
        // Currently calls a test method without using the city parameter
        return service.test();
    }

    /**
     * Retrieves current weather details for a specific city.
     * Example URL: GET /weather/my/London
     *
     * @param city the name of the city passed in the URL path
     * @return WeatherResponse object containing current weather data
     */
    @GetMapping("/my/{city}")
    public WeatherResponse getWeather(@PathVariable String city) {
        return service.getData(city);
    }

    /**
     * Retrieves a multi-day weather forecast for a specific city.
     * Example URL: GET /weather/forecate?city=London&days=3
     *
     * @param city the name of the city passed as a query parameter
     * @param days the number of forecast days passed as a query parameter
     * @return WeatherForecast object containing the forecast data
     */
    @GetMapping("/forecate")
    public WeatherForecast getForecast(@RequestParam String city, @RequestParam int days) {
        return service.getForecaste(city, days);
    }
}