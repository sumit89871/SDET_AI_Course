# Software and System Basics

## What it is

The basic building blocks of a software system.

## Why it matters

SDET work touches many layers. You need to know what each layer does before you test it.

## How it works

- Software: instructions that tell the computer what to do
- Application: software built for a user or business need
- Browser: app used to open websites and web apps
- Server: machine or service that receives requests and sends responses
- Frontend: part the user sees
- Backend: part that handles logic and data
- Database: stores data
- API: a way for systems to talk to each other
- Cloud: using managed computing resources over the internet

Think of a shopping app:
- the browser opens the app
- the frontend shows pages and buttons
- the backend handles business logic like login or order creation
- the database stores users, products, and orders
- APIs move data between parts of the system
- cloud hosts some or all of these components

Important beginner distinction:
- browser is a client application
- frontend is the part of the app shown inside the browser
- server is not the same as backend code, but backend code usually runs on servers
- database usually stores data but does not directly talk to the user screen

## How I use it

When I see a bug, I ask:
- Is the screen wrong? -> frontend
- Is the logic wrong? -> backend
- Is the saved data wrong? -> database
- Is one system failing to talk to another? -> API or integration
- Is the environment itself broken? -> cloud or infrastructure

This simple separation helps during debugging because not every failure is a UI problem.

## Small examples

- Browser opens an ecommerce page
- Frontend shows product cards
- Backend fetches product data
- Database stores product details
- API sends product data from backend to frontend

- User clicks "Add to cart"
- Frontend sends a request
- Backend adds the item
- Database stores the cart update
- Frontend shows "Item added"

## Quick practice

1. Explain browser, frontend, backend, API, and database in one line each.
2. For a login feature, write what the frontend does and what the backend does.
3. If product data is wrong on screen, list 3 places you would check first.

## Common mistakes

- Thinking browser and server are the same thing
- Thinking API always means public internet API
- Thinking cloud means only storage
- Thinking frontend contains all business logic
- Thinking database talks directly to the UI in most normal systems

## Where used in SDET/AI

- Web testing
- API testing
- Database validation
- AI app architecture discussions
