# Mini Load Balancer

## What this project does
A custom Layer-7 HTTP load balancer that distributes traffic across multiple backend servers using round-robin routing.

## Why load balancing is needed
- Prevents single server overload
- Enables horizontal scaling
- Improves availability

## Architecture
Client → Load Balancer → Multiple Backend Servers

## Features
- Round Robin routing
- Health checks
- Fault tolerance
- Horizontal scaling

## Failure Handling
- Backend crashes are detected
- Traffic rerouted to healthy servers

## Trade-offs
- Load balancer is a SPOF
- No retry logic for in-flight requests

## How to Run
1. Start backend servers
2. Start load balancer
3. Send requests to port 8080
