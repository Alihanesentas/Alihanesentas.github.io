---
title: can bus from the wire up
date: 2026-12-12
---

How differential signaling keeps a vehicle network talking, from the physics to a real platform.

A CAN bus carries thousands of messages per second through a vehicle full of motors, injectors and switching power electronics, over two thin wires, and it keeps working. The article starts from the physics and ends on my own motorcycle platform.

The article covers:

- why one wire against ground is not enough, and how a twisted pair cancels noise
- a short history of the two-wire idea, from Bell's 1881 patent to ISO 11898
- the CAN physical layer, arbitration, frames, error handling and fault confinement
- termination, and the one ohmmeter reading that finds most wiring faults
- a worked OBD-II example
- in practice: two buses with one gateway, SocketCAN on Linux, 29-bit UDS requests, a single tester enforced in code, bus-off handling and end-to-end protection, with code from the platform

Read it on Medium: https://medium.com/@alihanesentas45/can-bus-from-the-wire-up-how-differential-signaling-keeps-a-vehicle-talking-9b60cee371a0

Code: https://github.com/vehicle-platform
