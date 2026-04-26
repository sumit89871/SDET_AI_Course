"""Simple client-server simulation for beginners."""


def fetch_user(username):
    fake_db = {
        "sumit": {"username": "sumit", "role": "tester"},
        "alex": {"username": "alex", "role": "developer"},
    }
    return fake_db.get(username)


def handle_request(path, payload):
    if path == "/login":
        user = fetch_user(payload.get("username", ""))
        if not user:
            return {"status": 404, "message": "User not found"}
        return {"status": 200, "message": "Login success", "data": user}

    if path == "/search":
        term = payload.get("term", "")
        return {
            "status": 200,
            "message": "Search completed",
            "data": [f"result-for-{term}"],
        }

    return {"status": 400, "message": "Unknown path"}


def client_send_request():
    request = {
        "path": "/login",
        "payload": {"username": "sumit"},
    }

    print("Client sends request:", request)
    response = handle_request(request["path"], request["payload"])
    print("Server returns response:", response)


if __name__ == "__main__":
    client_send_request()

