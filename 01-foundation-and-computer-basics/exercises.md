# Exercises

## Basic understanding

1. Explain the difference between a browser and a server in 2 or 3 lines.
2. Explain the difference between frontend, backend, API, and database in simple words.
3. Write one example of frontend, backend, database, and infrastructure bugs.
4. Explain IP, DNS, port, protocol, latency, and timeout in beginner-friendly words.

## Hands-on

1. Run `implementation/client_server_simulation.py` and change the input path from `/login` to `/search`.
2. Add one more fake route in the script and return a new response.
3. Change a response status from `200` to `500` and explain what that means.
4. Print a message that says whether the failure looks like a client-side or server-side issue.

## Interview-style thinking

1. A login button is clickable, but users still cannot log in. Which layers would you check first and why?
2. A test passes locally but times out in CI. What are your first 5 checks?
3. A UI shows "Order created" but the record is missing in the database. List likely causes.
4. A website opens in one environment but not another. How would you check whether this is DNS, port, auth, or server health?
