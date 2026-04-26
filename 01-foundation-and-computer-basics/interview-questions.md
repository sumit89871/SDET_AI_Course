# Interview Questions

## Common questions

1. What is the difference between frontend and backend?  
Expected thinking: user-facing layer vs business logic and data layer.

2. What is the difference between an API and a database?  
Expected thinking: API moves data or actions between systems; database stores persistent data.

3. What happens when you type a URL in the browser?  
Expected thinking: DNS lookup, request, server processing, response, page render.

4. What is an API?  
Expected thinking: structured way for systems to communicate.

5. What is the difference between latency and timeout?  
Expected thinking: delay vs maximum waiting limit.

6. What does a database do?  
Expected thinking: stores and retrieves application data.

## Scenario-based questions

7. A page loads, but product data is missing. Which layers do you check?  
Expected thinking: network call, backend response, DB data, frontend rendering.

8. A request works in one environment but fails in another. What could be wrong?  
Expected thinking: config, auth, network, ports, DNS, environment data.

9. Why should an SDET understand infrastructure basics?  
Expected thinking: CI issues, test environment failures, distributed execution, debugging.

10. What is the difference between a functional bug and a reliability issue?  
Expected thinking: wrong behavior vs unstable/intermittent behavior.

11. A page shows success, but the database was not updated. How do you investigate?  
Expected thinking: request payload, backend processing, async jobs, DB write path, logs.

12. How would you explain client-server architecture to a beginner?  
Expected thinking: requester and responder with one simple example.
