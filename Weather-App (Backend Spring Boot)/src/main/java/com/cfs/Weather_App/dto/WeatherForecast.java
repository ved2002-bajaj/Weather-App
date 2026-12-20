package com.cfs.Weather_App.dto;

import java.util.List;

/**
 * Data Transfer Object (DTO) representing a weather forecast response.
 * Combines current weather details with a list of daily temperature forecasts.
 */
public class WeatherForecast {

    // Holds the current weather information for the requested city
    private WeatherResponse weatherResponse;

    // Holds the daily temperature forecast entries for the upcoming days
    private List<DayTemp> dayTemp;

    /**
     * Gets the current weather response details.
     *
     * @return the current WeatherResponse object
     */
    public WeatherResponse getWeatherResponse() {
        return weatherResponse;
    }

    /**
     * Sets the current weather response details.
     *
     * @param weatherResponse the WeatherResponse object to set
     */
    public void setWeatherResponse(WeatherResponse weatherResponse) {
        this.weatherResponse = weatherResponse;
    }

    /**
     * Gets the list of daily temperature forecasts.
     *
     * @return a list of DayTemp objects
     */
    public List<DayTemp> getDayTemp() {
        return dayTemp;
    }

    /**
     * Sets the list of daily temperature forecasts.
     *
     * @param dayTemp the list of DayTemp objects to set
     */
    public void setDayTemp(List<DayTemp> dayTemp) {
        this.dayTemp = dayTemp;
    }
}