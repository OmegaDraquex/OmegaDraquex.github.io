---
layout: post
title: Autonomous Navigation Robot Car
description: Bare-metal TI MSP430 firmware and multi-sensor navigation (ToF, optical flow, 9-DOF IMU) with auto motor calibration and ESP32 telemetry.
card_image: /assets/306front.jpg
order: 3
featured: true
skills:
  - MSP430 Bare-Metal C
  - IMU / ToF / Optical Flow
  - ESP32 Telemetry
  - SMD Soldering & Rework
repos:
  - label: View on GitHub (ECE306)
    url: https://github.com/OmegaDraquex/ECE306
    icon: github
card_thumb: /assets/thumbs/line-tracking-robot.webp
redirect_from:
  - /projects/line-tracking-robot/index/
---

## Description

ECE 306 Embedded Systems is an infamous class at NCSU. Either you love it, hate it, or hate that you love it. It is time-consuming. it is so hands-on; sometimes it is terrible; most of the time it is a lot of fun!

## Photos

{% include image-gallery.html images="/assets/306carearlydaysdiagnosedbrokencapacitormicroscopepicture.jpg" height="350" %}

The semester had a rocky start. Because of alleged restrictions on when the department could order the parts, they were ordered very close to the start of the semester. It took way longer than normal for us to receive our parts. When we received them, we were told that fabrication mistakes were expected occasionally, and we were instructed to inspect our board for defects before plugging it in. I recently bought a cheap digital microscope, so I reviewed each SMT component. I found a capacitor that had been decapitated like 95% of the way through. I tried to desolder it for a bit, but it was really, really stuck on there. The TA I brought it to had just as much trouble as I did getting it off and tried many different strategies. What ended up working was drowning the component in an absurd amount flux and doing a long boil, sending the component to the surface.

{% include image-gallery.html images="/assets/306-18650-2sbatterypackold-originalconfig.jpg" height="350" %}
{% include image-gallery.html images="/assets/bottomof306car.jpg" height="350" %}
My instructor said that many people would have issues because they aren't monitoring their remaining battery life. The car's stock configuration uses a power supply consisting of four AA batteries in series. Instead of dealing with all the drawbacks of disposable batteries, I ordered four 18650 Lithium-Ion batteries, a DC-to-5V high-current converter board, a 2S Battery Management System (BMS), and a high-rated battery charger. My original design connected two lithium-ion batteries in series to the BMS, connected the output to a rocker switch, connected the rocker switch to the converter, and connected the converter to the car's battery input. I used the DC-to-5V board because I did not know how much voltage the car could handle. I knew that it could take at least 6.3V, but my batteries could bring it up to 7-8V. Recently, I simplified this power design a lot after learning it can handle up to about 15V. Now, it is just the batteries and the BMS. I also cut it down because keeping it at 5V limited how fast my motors could run.

{% include image-gallery.html images="/assets/306carcloseupbutwitha3dprintedsilvergrandmarquisshellorhaton.jpg" height="350" %}
This is a 3D printed cover I used to use with my robot car to protect it during transportation.

{% include image-gallery.html images="/assets/306ircustomshroud.png" height="350" %}
I 3D-printed a custom shroud for my IR Sensor Board setup on my car. We were given one, but I wanted to make some modifications to see if that would make it perform more consistently. I used digital calipers to recreate the original design in SOLIDWORKS. I made a few modifications, such as making it a bit taller and adding channels to isolate the IR Sensor Pairs from the emitters. I set it too low to the ground, which is fine in normal conditions, but we were warned that on demo day we would need to be able to drive up onto a platform, which my design cannot do. I later redesigned it to print it in ASA and include a thin slot for me to add aluminum foil within the walls. Then I covered that in electrical tape, all to block as much interference IR from coming in.
{% include image-gallery.html images="/assets/PXL_20261115_004548369.jpg" height="350" %}
Once time permitted, I became interested in adding more sensors to my car to upgrade its capabilities. I identified some unused pins, set them up for I2C, and ordered some sensors. The first extra sensor I implemented was a BNO055 9DOF Inertia sensor. With it, the car can detect what angle the car is facing and the angular velocity. The first feature I got out of it was being able to autonomously calibrate what the lowest voltage the motors can take before they actually move by recording the exact DAC value that the car is at when the sensor detects a change in angular velocity. I also use it to calibrate the PWM values required to make each of the motors run at the same rate so the car can drive straight. The second sensor I implemented was a VL53L0X Time-of-Flight (ToF) Laser Distance Sensor. I had a few left over from a previous project. It detects how far away objects are from the car. I use it to slow the car down when it gets too close to the wall or other objects. The third optional sensor I implemented was the PMW3901 (bridged by a Seeed Studio XIAO SAMD21) Optical Flow Odometry Sensor. It is similar to the sensor you would find in a computer mouse. This one I can use to tell the car to move a very specific distance or flag when the car is being told to move but the sensor does not detect displacement. I also use it to very roughly map out the path the car takes. I had to do so much troubleshooting to get all of these to work. They all share an SDA SCL pair. Some of the issues include powering the XIAO from the 3.3V rail instead of 5V, a swapped SDA SCL on one component, not driving a pin to ground that was supposed to be, not restricting the I2C probing behind a start up delay and voltage range, not having a way for the sensors to recover if they temporarily dropped out and more. I used Antigravity GUI to run a troubleshoot, plan, code, flash, test, loop when a lot of the bugs were piling up and I was not sure what was going wrong firmware-wise.  

{% include image-gallery.html images="/assets/app.png" height="350" %}
This is the Android App that I had Antigravity make. It provides several convenient functions. The first is that the robot car is programmed to publish its IP address, subnet mask, and port number to a ntfy topic, the app pulls the latest ntfy message and autofills the car's IP address, so I do not have to be near the car to read and manually input it. I can also read the voltage of the car batteries from the app. I can read the values of the three sensors on the car and have a fun little map to see roughly what path the car took. It can send commands to control the car with a joystick or with more precise angle and distance commands. It also lets me trigger the autocalibration mode.
## Demo video

{% include youtube-video.html id="UGPsE9ZyQIk" autoplay="false" %}

## Project 10 and Demo Day

The last project of the semester, Project 10, was the final demo. The first portion was to navigate the Engineering Building Atrium using Wi-Fi commands. The last part was to issue one command from the final starting pad: drive across the floor to the whiteboard, stop, switch on line following, and follow the line course laid out on the board (the track is pictured below). Follow the line in, go around the circle twice, and exit the circle on a secant. The WiFi driving part was easy, and I finished it quickly.

{% include image-gallery.html images="/assets/306project10track.jpg" height="350" %}
The Project 10 black line course, printed sheets laid out. Angled entry on the left, circle on the right.

The line is where I made it hard on myself. The easy way, the way most people did it, was to drive in an arc, bypassing the left portion and joining the line on its middle section and turn left into the circle. I took the angled entry instead, intercepting the line at its starting point, head on. In the lab and in practice, that intercept worked every single time.

Demo day was December 1st, and I showed up an hour late. Not out of carelessness. Two of my classmates were stuck before the demo even started, and I did not want to leave them behind. The first could not get his car connected to the WiFi. That one was a genuinely hard debug. We scrutinized his code and it seemed acceptable. and it turned out his car's mac address registration had quietly bugged out; deleting the entry and adding it again got him going. The second classmate's ESP32 would not respond to serial commands, and this was already her replacement WiFi board, straight from the instructor, doing the same thing as the board it replaced. I swapped boards back and forth between her car and mine until the fault moved with her board, and that isolated it: it was her Wi-Fi board. A friend who had already finished his demo lent me his WiFi board, I lent it to her, and she got to do her demo. Only then did I start mine, after the big commotion at the beginning had died down.

We had six attempts to complete the last section, with something like a 50 minute queue of robot cars to wait through between attempts. The intercept that never missed in practice did not work right for my first five attempts. Once I started telling the car manually which direction to turn after the intercept instead of relying on autodetection, it got better, but what it really needed was a more robust line following routine. On my final attempt, it went around the circle once, then left the circle and started following the line again instead of taking the second loop and the secant exit. So I did all of it except the final part.

I have my theories about why. Battery voltage dropping after the long waits in line. The GoPro changing the weight and inertia of the car. Honestly, I think my luck of it working just ran out at the wrong time. It only cost a few points. The demo is graded by how much of each section you complete, cumulatively across attempts, and I had most of it.

If I were to redo it, I would not use one line following routine for the whole course. On the board section, it would be easier to follow with the left sensor and bounce back off the right sensor until reaching the circle, and then switch to following the inside edge of the circle once I was on it. Different routines for different parts of the line.

Same disclosure as the rest of this page, because it applies to the whole project: a lot of this car's code was written with AI help, the same way the app and the troubleshooting loop above were. The hardware work, the sensor integration, the setup and calibration, and the debugging were mine.

{% include image-gallery.html images="/assets/306demodayatrium.jpg" height="350" %}
Demo day, December 1st. Every car in the class staged in the EBII atrium.

{% include image-gallery.html images="/assets/306demodayholdingcar.jpg" height="350" %}
The finished car on demo day, nameplate and all.

{% include image-gallery.html images="/assets/306carfinalconfig.jpg" height="350" %}
The car in its final configuration. The board peeking out at the front is the VL53L0X time-of-flight sensor, and the GoPro rode on the front for the demo runs.

The video below is the GoPro footage from the car itself, sped up.

{% include youtube-video.html id="U-hERAEKGK0" autoplay="false" %}
