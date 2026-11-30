# ADDED: `tools.types` (Flight, WeatherResult) is imported by the Code-tab files but never shown.
from typing import TypedDict


class WeatherResult(TypedDict):
    city: str
    temperature: int
    humidity: int
    wind_speed: int
    feels_like: int
    conditions: str


class Flight(TypedDict, total=False):
    airline: str
    airlineLogo: str
    flightNumber: str
    origin: str
    destination: str
    date: str
    departureTime: str
    arrivalTime: str
    duration: str
    status: str
    statusColor: str
    price: str
    currency: str
