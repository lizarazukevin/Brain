"""Reverse geocoding with OpenStreetMap's Nominatim."""

import logging
import time

import requests

logger = logging.getLogger(__name__)

URL = "https://nominatim.openstreetmap.org/reverse"
HEADERS = {"User-Agent": "lizarazukevin.dev gallery"}
CITY_KEYS = ("city", "town", "village", "municipality", "county")
TIMEOUT_SECONDS = 5


class Throttle:
    """Spaces calls at least `interval` seconds apart, within one process."""

    def __init__(self, interval: float):
        self.interval = interval
        self._last_call = 0.0

    def wait(self) -> None:
        elapsed = time.monotonic() - self._last_call
        time.sleep(max(0.0, self.interval - elapsed))
        self._last_call = time.monotonic()


# Nominatim's usage policy allows at most one request per second.
throttle = Throttle(interval=1.0)


def reverse_geocode(lat: float, lng: float) -> dict[str, str]:
    """City-level place for a coordinate. Returns {} if the lookup fails."""
    params = {
        "lat": lat,
        "lon": lng,
        "format": "jsonv2",
        "zoom": 10,
        "accept-language": "en",
    }
    throttle.wait()
    try:
        response = requests.get(
            URL,
            params=params,
            headers=HEADERS,
            timeout=TIMEOUT_SECONDS,
        )
        response.raise_for_status()
        address = response.json().get("address", {})
    except requests.RequestException:
        logger.warning("Reverse geocoding failed", exc_info=True)
        return {}

    city = next((address[key] for key in CITY_KEYS if key in address), "")
    return {
        "city": city[:80],
        "region": address.get("state", "")[:80],
        "country": address.get("country", "")[:80],
        "country_code": address.get("country_code", "").upper()[:2],
    }
