"""Small Python fundamentals demo for SDET beginners."""


def is_success(code):
    return 200 <= code < 300


def build_headers(token):
    return {"Authorization": f"Bearer {token}"}


def print_request_summary(token):
    headers = build_headers(token)
    print("Request headers:", headers)


class ApiResponse:
    def __init__(self, status_code, message):
        self.status_code = status_code
        self.message = message

    def summary(self):
        return f"{self.status_code} - {self.message}"


def main():
    base_url = "https://api.example.com"
    status_codes = [200, 201, 404, 500]

    print("Base URL:", base_url)
    print_request_summary("demo-token")

    print("\nSuccessful status codes:")
    for code in status_codes:
        if is_success(code):
            print(code)

    test_results = [
        {"name": "login", "status": "passed"},
        {"name": "search", "status": "failed"},
        {"name": "checkout", "status": "passed"},
    ]

    failed_tests = [item["name"] for item in test_results if item["status"] == "failed"]
    print("\nFailed tests:", failed_tests)

    response = ApiResponse(200, "Request completed")
    print("\nResponse summary:", response.summary())

    try:
        int("abc")
    except ValueError:
        print("\nHandled ValueError for bad integer conversion")


if __name__ == "__main__":
    main()
