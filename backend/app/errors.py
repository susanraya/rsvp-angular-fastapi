"""HTTP error codes the API's endpoints return.

One constant per error, each pairing the HTTP status FastAPI raises it with and a
short, stable message. A route lists the ones it can return in its `responses=`
mapping, so the OpenAPI document -- and the client generated from it -- describe
every failure before the handler that raises it is written.
"""

from typing import Final, TypedDict


class ApiError(TypedDict):
    status_code: int
    detail: str


EMAIL_ALREADY_REGISTERED: Final[ApiError] = {
    "status_code": 409,
    "detail": "This email address is already registered.",
}

INVALID_PASSWORD: Final[ApiError] = {
    "status_code": 422,
    "detail": "Password does not meet the required rules.",
}
