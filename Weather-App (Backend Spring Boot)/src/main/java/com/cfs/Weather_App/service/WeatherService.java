package com.cfs.Weather_App.service;

import com.cfs.Weather_App.dto.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.List;

/**
 * Service layer responsible for calling the external weather API
 * and mapping the API responses into application DTOs.
 */
@Service
public class WeatherService {

    // API key injected from application.properties / application.yml
    @Value("${weather.api.key}")
    private String apiKey;

    // Base URL for fetching current weather data
    @Value("${weather.api.url}")
    private String apiUrl;

    // Base URL for fetching multi-day weather forecast data
    @Value("${weather.api.forecaste.url}")
    private String apiForecasteUrl;

    // RestTemplate instance used to make HTTP GET requests to the weather API
    private RestTemplate template = new RestTemplate();

    /**
     * Health-check method to verify that the service is working.
     *
     * @return a confirmation message ("All Good")
     */
    public String test() {
        return ("All Good");
    }

    /**
     * Fetches current weather data for the specified city from the external API.
     *
     * @param city the name of the city to retrieve weather for
     * @return WeatherResponse containing location details, condition, and temperature in Celsius
     */
    public WeatherResponse getData(String city) {
        // Build the request URL with API key and city query parameter
        String url = apiUrl + "?key=" + apiKey + "&q=" + city;

        // Call the external API and deserialize the JSON response into Root
        Root response = template.getForObject(url, Root.class);

        // Map the relevant fields from Root into WeatherResponse DTO
        WeatherResponse weatherResponse = new WeatherResponse();
        weatherResponse.setCity(response.getLocation().name);
        weatherResponse.setRegion(response.getLocation().region);
        weatherResponse.setCountry(response.getLocation().country);
        weatherResponse.setCondition(response.getCurrent().getCondition().getText());
        weatherResponse.setTemperature(response.getCurrent().getTemp_c());

        return weatherResponse;
    }

    /**
     * Fetches both current weather and a multi-day temperature forecast for a city.
     *
     * @param city the name of the city to retrieve the forecast for
     * @param days the number of forecast days to fetch
     * @return WeatherForecast containing current weather and a list of daily temperatures
     */
    public WeatherForecast getForecaste(String city, int days) {
        WeatherForecast weatherForecast = new WeatherForecast();

        // Reuse getData() to populate the current weather portion of the response
        WeatherResponse weatherResponse = getData(city);
        WeatherForecast response = new WeatherForecast();
        response.setWeatherResponse(weatherResponse);

        // List to hold mapped daily temperature forecast entries
        List<DayTemp> dayList = new ArrayList<>();

        // Build the forecast request URL with API key, city, and number of days
        String url = apiForecasteUrl + "?key=" + apiKey + "&q=" + city + "&days=" + days;

        // Call the external forecast API and deserialize the JSON response into Root
        Root apiResponse = template.getForObject(url, Root.class);
        Forecast forecast = apiResponse.getForecast();
        ArrayList<Forecastday> forecastday = forecast.getForecastday();

        // Iterate through each forecast day and map min, avg, and max temperatures in Celsius
        for (Forecastday rs : forecastday) {
            DayTemp d = new DayTemp();
            d.setDate(rs.getDate());
            d.setMinTemp(rs.getDay().mintemp_c);
            d.setAvgTemp(rs.getDay().avgtemp_c);
            d.setMaxTemp(rs.getDay().maxtemp_c);
            dayList.add(d);
        }

        // Attach the daily forecast list to the final response object
        response.setDayTemp(dayList);
        return response;
    }
}