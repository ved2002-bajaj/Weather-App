package com.cfs.Weather_App.dto;

/**
 * Data Transfer Object (DTO) representing the current weather response
 * for a specific location.
 */
public class WeatherResponse {

    // Name of the city
    private String city;

    // Name of the country
    private String country;

    // Region or state where the city is located
    private String region;

    // Current weather condition description (e.g., Sunny, Cloudy, Rain)
    private String condition;

    // Current temperature value
    private double temperature;

    /**
     * Default no-argument constructor required for JSON serialization/deserialization.
     */
    public WeatherResponse() {
    }

    /**
     * Parameterized constructor to initialize all weather response fields.
     *
     * @param city        the name of the city
     * @param country     the name of the country
     * @param region      the region or state
     * @param condition   the current weather condition
     * @param temperature the current temperature
     */
    public WeatherResponse(String city, String country, String region, String condition, double temperature) {
        this.city = city;
        this.country = country;
        this.region = region;
        this.condition = condition;
        this.temperature = temperature;
    }

    /**
     * Gets the city name.
     *
     * @return the city name
     */
    public String getCity() {
        return city;
    }

    /**
     * Sets the city name.
     *
     * @param city the city name to set
     */
    public void setCity(String city) {
        this.city = city;
    }

    /**
     * Gets the country name.
     *
     * @return the country name
     */
    public String getCountry() {
        return country;
    }

    /**
     * Sets the country name.
     *
     * @param country the country name to set
     */
    public void setCountry(String country) {
        this.country = country;
    }

    /**
     * Gets the region or state name.
     *
     * @return the region name
     */
    public String getRegion() {
        return region;
    }

    /**
     * Sets the region or state name.
     *
     * @param region the region name to set
     */
    public void setRegion(String region) {
        this.region = region;
    }

    /**
     * Gets the current weather condition description.
     *
     * @return the weather condition
     */
    public String getCondition() {
        return condition;
    }

    /**
     * Sets the current weather condition description.
     *
     * @param condition the weather condition to set
     */
    public void setCondition(String condition) {
        this.condition = condition;
    }

    /**
     * Gets the current temperature.
     *
     * @return the temperature value
     */
    public double getTemperature() {
        return temperature;
    }

    /**
     * Sets the current temperature.
     *
     * @param temperature the temperature value to set
     */
    public void setTemperature(double temperature) {
        this.temperature = temperature;
    }
}