# Implementation Notes

## What is built

A tiny Python script that simulates:
- a client sending a request
- a server handling it
- a simple data lookup
- a response coming back

## Why it matters

This makes request-response flow easier to understand before real API testing.

## How to run

From repo root:

```powershell
python .\01-foundation-and-computer-basics\implementation\client_server_simulation.py
```

## How to modify

- Change the `path` value to test another route
- Add a new route in `handle_request`
- Change response status codes and messages

