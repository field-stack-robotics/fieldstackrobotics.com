# Caretta: Open-Source ROS 2 Robot Kit

Caretta is an open-source ROS 2 robot kit for indoor robotics. It is named after the loggerhead sea turtle (*Caretta caretta*), which nests on the beaches where it is built.

```{raw} html
<p align="center" class="fsr-img fsr-wide"><img src="_static/caretta/caretta-open-source-ros2-robot-kit.png?v=2" alt="Caretta, an open-source ROS 2 robot kit with two wheels, a 2D LiDAR and an e-stop button" width="760"></p>
<p align="center"><em>Caretta's 3D model, as used in the simulator.</em></p>
```

```{raw} html
<div class="fsr-note"><strong>Status:</strong> The simulation is complete. The physical robot is in development.</div>
```

## 1. Current Capabilities

The following features run entirely in simulation and require no hardware. All you need is a computer with Ubuntu 22.04 and ROS 2 Humble.

### Teleoperation

Drive the robot in Gazebo using the keyboard. This is the quickest way to get a feel for how the robot moves.

```{raw} html
<p align="center" class="fsr-img fsr-wide"><video src="_static/try/drive.mp4" aria-label="Driving Caretta in Gazebo with the keyboard" width="760" autoplay loop muted playsinline></video></p>
```

### Mapping

Build a map of the environment with SLAM Toolbox while you drive the robot around.

```{raw} html
<p align="center" class="fsr-img fsr-wide"><video src="_static/try/slam_office.mp4" aria-label="Caretta mapping the office world with SLAM" width="760" autoplay loop muted playsinline></video></p>
```

### Autonomous Navigation

Send a goal on the map, and Nav2 plans a path and drives the robot to it.

```{raw} html
<p align="center" class="fsr-img fsr-wide"><video src="_static/try/nav2.mp4" aria-label="Caretta driving to a goal with Nav2" width="760" autoplay loop muted playsinline></video></p>
```

### Simulation Environments

Three environments are included: a house, an office and an outdoor area. You choose one when you start the simulation.

```{raw} html
<div class="fsr-worlds">
<figure><img src="_static/try/world_house.jpg" alt="Caretta in the house world in Gazebo"><figcaption>House</figcaption></figure>
<figure><img src="_static/try/world_office.jpg" alt="Caretta in the office world in Gazebo"><figcaption>Office</figcaption></figure>
<figure><img src="_static/try/world_outdoor.jpg" alt="Caretta in the outdoor world in Gazebo"><figcaption>Outdoor</figcaption></figure>
</div>
```

## 2. Try It

The step-by-step guide shows you how to run Caretta in simulation, from installation to mapping and navigation.

```{raw} html
<p><a class="rln-card__button" href="try">Try Caretta</a></p>
```

Teaching a club or class? [Request a free workshop →](https://forms.gle/tcUAAZQtHgBdUdGb8)

## 3. Specs

The values below are taken from Caretta's robot model (URDF).
They describe the current design and may change during development of the physical robot.

| | |
|---|---|
| **Drive** | Differential drive: 2 wheels and a caster |
| **Size** | About 21 × 18 × 10 cm (base) |
| **Wheels** | 69 mm diameter, 209 mm apart |
| **Top speed** | 0.3 m/s |
| **2D LiDAR** | 360°, 10 Hz, up to 20 m |
| **IMU** | 100 Hz |
| **Camera** | 800 × 800, 30 fps |
| **Safety** | E-stop button |
| **Power** | Current sensor for the battery management system |
| **Software** | ROS 2 Humble, Gazebo Fortress, Nav2, SLAM Toolbox |
| **License** | Apache-2.0 |

## 4. Open Source

All software is published on GitHub under the Apache-2.0 license:

- [caretta](https://github.com/field-stack-robotics/caretta): robot model and navigation
- [caretta_simulator](https://github.com/field-stack-robotics/caretta_simulator): Gazebo worlds and launch files

Development progress, including test results and known issues, is documented on the [blog](blog/index.md).

## 5. FAQ

:::{dropdown} Is Caretta open source?
Yes. All software is published on GitHub under the Apache-2.0 license.
:::

:::{dropdown} Which ROS 2 version does it use?
ROS 2 Humble with Gazebo Fortress, on Ubuntu 22.04.
:::

:::{dropdown} Can I try it without the robot?
Yes. All current features run in simulation. See the [Try Caretta](try.md) guide.
:::

:::{dropdown} Can I buy the kit?
Not yet. The physical kit is in development. Join early access to be notified when it becomes available.
:::

:::{dropdown} Where can I ask questions?
Questions are welcome on our [Discord](https://discord.gg/NCBbzgu32) server.
:::

```{include} _snippets/kit-early-access.md
```
