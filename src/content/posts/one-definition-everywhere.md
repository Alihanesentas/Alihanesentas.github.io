---
title: one definition, everywhere
date: 2026-12-12
---

A single source of truth for vehicle signals, from the CAN bus to the cloud.

In a vehicle, one signal like speed travels through microcontrollers, a Linux computer, a backend and a phone app. Every layer is a new place to define it again, slightly differently, and nothing crashes when it drifts: the numbers are just wrong.

The article covers:

- what a software-defined vehicle is, and why it multiplies every signal
- the formats the automotive industry already agrees on: DBC, LDF, FIBEX, ARXML, ODX, A2L and COVESA VSS
- how carmakers keep thousands of signals consistent with a communication matrix and generated code
- how I applied the same idea on my motorcycle platform with open-source tools: one definitions repository, a generator that checks everything before it writes a single file, and Eclipse Kuksa on the Linux side
- what it costs

Read it on Medium: https://medium.com/@alihanesentas45/one-definition-everywhere-a-single-source-of-truth-for-vehicle-signals-8ecdf2fc94db

Source repository: https://github.com/vehicle-platform/vehicle-defs
