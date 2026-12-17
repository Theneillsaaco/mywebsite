---
title: 6-axis robotic arm
summary: A six-axis robotic arm controlled from the browser, with kinematics solved in F#/C# and servos driven by an Arduino.
order: 2
icon: precision-manufacturing
tone: secondary
tags: [Robotics, Embedded, Web, F#]
stack: [F#, C#, TypeScript, Astro, React, SignalR, WebSocket, Arduino]
featured: false
---

A full-stack robotics project that goes from a gamepad in the browser to servos moving on a real arm. The kinematics live in a typed F#/C# backend, the control interface is built with Astro and React, and an Arduino runs the servos. Each layer does one job, so the math, the interface and the hardware can change independently.

## How it works

1. **Input:** the web interface reads a gamepad joystick directly in the browser, or takes target positions from the UI.
2. **Real-time link:** the frontend talks to the backend over SignalR, so commands and state travel both ways without polling.
3. **Kinematics:** the backend solves **forward and inverse kinematics** for the six joints, turning a target position for the end effector into an angle for each joint.
4. **Hardware:** the backend sends those angles to a **WebSocket server running on the Arduino**, which drives the servos.

## What I built

- **Kinematics engine:** forward and inverse kinematics for a six-joint arm, written in F#/C#.
- **Real-time backend:** a SignalR hub that connects the browser to the arm.
- **Servo control:** a WebSocket server on the Arduino that receives joint angles and moves the servos.
- **Browser control interface:** an Astro and React frontend in TypeScript, with gamepad support through the browser.

## Why this stack

- **F# for the math:** kinematics is pure computation, which fits functional code and is easy to test without hardware.
- **SignalR and WebSocket:** both give low-latency, two-way communication, which matters when a joystick is steering a physical arm.
- **Arduino over WebSocket:** the board only needs to receive angles and move servos, and all the real logic stays on the computer.
