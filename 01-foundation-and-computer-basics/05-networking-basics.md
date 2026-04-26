# Networking Basics

## What it is

A small set of words used to describe how systems connect and communicate.

## Why it matters

These words appear in logs, CI failures, API errors, and interview questions.

## How it works

- IP: address of a machine on a network
- DNS: converts a name like `example.com` into an IP
- Port: logical door used by a service
- Protocol: communication rule set, like HTTP or HTTPS
- Latency: delay before a response starts
- Timeout: wait limit before a request is treated as failed

Simple flow:
1. client wants to reach `example.com`
2. DNS helps find the IP
3. client connects to the right port
4. protocol rules decide how data is exchanged
5. latency affects speed
6. timeout decides when to stop waiting

Useful mental model:
- domain name = human-friendly name
- IP = machine-friendly address
- port = correct service opening on that machine
- protocol = rules for communication

## How I use it

When something fails:
- DNS issue -> name not resolved
- wrong port -> service unreachable
- protocol mismatch -> connection or request errors
- high latency -> slow response
- timeout -> request fails after waiting too long

When reading failures:
- "name could not be resolved" often points to DNS
- "connection refused" often points to wrong port or stopped service
- "request timed out" often points to slowness, network delay, or server delay

## Small examples

- DNS problem: site name does not resolve
- Port problem: service is running but the wrong port is used
- Timeout problem: backend responds too slowly
- Latency problem: page loads, but very slowly
- Protocol example: browser uses HTTP/HTTPS to talk to web servers

- IP example: two different servers have different IP addresses
- Port example: one machine can run different services on different ports

## Quick practice

1. Explain the difference between domain name, DNS, and IP.
2. Explain the difference between latency and timeout with one example each.
3. If an application says "connection refused", what are 2 or 3 possible causes?

## Common mistakes

- Mixing up URL, IP, and DNS
- Thinking port is a physical network device
- Treating latency and timeout as the same thing
- Thinking a timeout always means the server is fully down
- Ignoring environment-specific network settings in CI or test labs

## Where used in SDET/AI

- API debugging
- CI environment setup
- Selenium grid or remote execution setup
- Model service and vector DB connectivity
