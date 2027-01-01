---
title: "Things to do in a space city: fly, drive, play"
h1: "Things to do"
crumb: Things to do
description: "Fly a glider inside a spinning city, race a rocket round the hull, take the Concordia shuttle off its berth or drive the Roadster on a floor that weighs you by speed. Free in the browser."
lead: "Concordia is a place to fly and drive as well as to walk. A glider over the city, a rocket racer outside the hull, a one-seat utility tug, the 64 m Earth shuttle and an electric sports car on the rotor floor all run on the same physics the station is built on, in your browser, with no install."
nav: games
hero: gm-glider-cockpit
ctaViewpoint: glider-take-off
ctaLabel: Start with the glider · 3D
schema: WebPage
updated: 2026-12-21
related:
  - /science/gliding/
  - /science/racing/
  - /science/driving/
  - /science/getting-there/
  - /places/spaceport/
---

## Ways to move through Concordia {#vehicles}

<nav class="games-index" aria-label="Vehicles"><a href="#tug">Utility tug</a><a href="#glider">Glider</a><a href="#racer">Rocket racer</a><a href="#shuttle">Concordia shuttle</a><a href="#roadster">Roadster</a><a href="#more-vehicles">More vehicles</a><a href="#controls">Controls</a></nav>

<p class="game-actions"><a class="btn btn--primary btn--lg" href="/explore/?mode=explore&viewpoint=residential-street&garage=open">Open the vehicle hangar · 3D</a></p>

{% facts %}
120 kg | the glider with its pilot, on a 16 m² wing | design
2,300 m/s | the racer's whole fuel budget, start to stop | design
155 t | the shuttle on a ferry flight, 33 s to turn round | design
157 m/s | speed of the rotor floor the glider flies over | physics
{% endfacts %}

Each vehicle is a different lesson in the same physics. The glider flies in air that turns with the floor, so which way you point changes how much you weigh. The racer has no air at all, so every corner is paid for in propellant. The shuttle has the racer's physics at 56 times the mass, so it handles like a ship and plans its stops kilometres ahead. The utility tug goes where the weight runs out. The Roadster is the one that stays on the ground, and the spin still decides how much it weighs.

## Fly the Utility Tug {#tug}

{% shot "gm-tug-city" "The utility tug out over Tsiolkovsky, the first rotor: one open seat, four swivelling fans, and a city whose floor curves up ahead." %}

Take the controls of a one-person aircraft inside a rotating space habitat. Fly through city streets, climb through the artificial sky, and watch gravity disappear as you approach the axis. Switch off flight assistance to experience the Coriolis effect firsthand, or venture into vacuum on nitrogen thrusters.

<p class="game-actions"><a class="btn btn--primary btn--lg" href="/explore/?mode=explore&utilityTug=fly">Launch flight →</a></p>

The link puts you in the seat on a pad 246 m up the end wall, ready to lift off: hold Space to rise and W to go. The tug weighs 250 kg with its pilot. Low down it tilts into its flight like a quadcopter; as weight falls away the cockpit stays level and the fans swing to push. {% basis "design" %} Hovering takes 75 kW at 1 g and drains the battery in about 12 minutes; at 0.1 g it takes 2.6 kW and lasts nearly four hours. {% basis "physics" %}

{% shots "gm-tug-cockpit" "Y moves you into the seat, between the front fans." "th-utility-tug-upper" "The upper frame dock, 900 m above the city floor and above the artificial sky." %}

What to try:

- **Climb through the sky.** Press T and it flies itself up through one of the openings round the ascenders, on to inspection points on the structure and the hub dock, then home. Move to take control.
- **Feel the spin.** Hold Shift to fly manually. Nothing cancels Coriolis then, so the tug drifts sideways as you climb or cross the rotor.
- **Pull the parachute.** F opens it below the sky, with 60 m or more of clear fall.
- **Leave the air.** At the hub dock, K locks you out into the gap between rotors, where the fans stop and nitrogen thrusters take over.
- **Call it.** Anywhere there is air, B opens the vehicle hangar and 4 summons a tug: it flies in and lands beside you.

## Glider: flying inside a spinning city {#glider}

{% shot "gm-glider-chase" "Chase view over Tsiolkovsky, the first rotor, 220 m up. The floor curves up ahead and overhead, and the glider follows that curve, held on it by its wing." %}

Take off from a street in the Arbor quarter, climb over the rooftops and fly the length of a city that curls up into the sky on both sides. The floor turns at 157 m/s, and the air turns with it, so flying with the spin makes you heavier and flying against it makes you lighter. Climb to 2,200 m, fly backward at 18.8 m/s and your wing needs no lift at all. {% basis "physics" %}

{% shots "gm-glider-takeoff" "The take-off run down the street: hold Space for power and it lifts off by itself." "gm-glider-high" "300 m up. From here the rotor is a 5 km tube with the city on its inside, and you feel 1.07 g." %}

What to try:

- **Drop the ball.** Press R over a street and watch it curve backward as it falls. From 450 m it takes 11.4 s and lands 221 m antispinward of the spot below.
- **Land it.** Push the nose down below 60 m and the autopilot flies the approach, holds the airbrakes out and rounds out onto the wheels.
- **Fly crabbed.** The air drifts up to 3 m/s along the axis, with gusts. Across it the glider flies 12 degrees off its track.
- **Loop it.** In manual flight (T) the glider loops and flies inverted. It can also crash.

<p class="game-actions"><a class="btn btn--primary" href="/explore/?viewpoint=glider-take-off">Fly the glider · 3D</a><a class="btn" href="/explore/?viewpoint=glider-over-city">Start in the air</a><a class="btn" href="/science/gliding/">How flying in a rotor works</a></p>

## Rocket racer: a race on a fuel budget {#racer}

{% shot "gm-racer-hull" "The racer at 120 m/s alongside the hull truss. With no drag there is no top speed: the tanks decide how fast a crew can fly the course." %}

The racer is a 2.7 t two-seat rocket that launches off its own dock on top of the spaceport and races through gates of four drone beacons along the hull. There is no air to turn against and no road to grip, so a turn is a burn sideways. Every crew gets the same 2,300 m/s of velocity change, and the cockpit tape shows, live, how much of it the remaining gates and the final stop will cost. {% basis "physics" %}

{% shots "gm-racer-launch" "Launch: the racer pushes up off its table on its belly thrusters and lights the engine 28 m above the deck. The rings are the gates." "gm-racer-cockpit" "From the cockpit, past the bronze canopy bow: speed, the delta-v tape and what you can afford to spend on going faster." "gm-racer-flare" "The red flare at the right was struck with F. Nothing pushes it, so it flies on in a straight line while you turn away." %}

What to try:

- **Fly the sprint.** 12.9 km through the gates in about 100 s. Coast straight and kick hard at each gate; a smooth curve is the most expensive way round a corner.
- **Use the space brake.** X turns the craft round and burns until it is at rest. From 100 m/s that takes 440 m.
- **Go manual.** T drops the 3 g cap and the safety net. Near dry, a free spin about the middle axis turns into a tumble on its own: the {% term "Dzhanibekov effect" %}.

<p class="game-actions"><a class="btn btn--primary" href="/explore/?viewpoint=racer-pit">Fly the racer · 3D</a><a class="btn" href="/science/racing/">Why each turn costs fuel</a></p>

## Concordia shuttle: a 64 m ship by hand {#shuttle}

{% shot "gm-shuttle-flight" "The Concordia shuttle at 250 m/s past the station's domed end. On four engines it pulls 0.42 g, and a full turn takes 33 s." %}

The shuttle is the vehicle that carries passengers to the transfer station in Earth orbit, flown here empty with full tanks. It uses the racer's physics at 155 t, so everything takes longer: 4.5 km to stop from 100 m/s, most of it spent turning round. The HUD marks where you would come to rest if you braked now, and that marker is how you fly it. {% basis "physics" %}

{% shots "gm-shuttle-rail" "The launch rail: a sled on the 14.7 km guideway along the hull throws the shuttle out at 100, 250 or 540 m/s." "gm-shuttle-arrays" "Arrays out. F unfolds the solar arrays and radiators once you are clear of the station." %}

Two ways out:

- **From the dock.** The shuttle backs out of its berth and turns, then hands you the controls on thrusters only. Thread 64 m of ship out of the port at 0.1 m/s², then light the main engines once the plume is clear of the glass.
- **From the rail.** The sled runs the shuttle down the guideway at 1 g and lets go. At 540 m/s you are on the Earth departure line, and coming back costs half your fuel.

<p class="game-actions"><a class="btn btn--primary" href="/explore/?viewpoint=shuttle-a03">Fly from the dock · 3D</a><a class="btn" href="/explore/?viewpoint=shuttle-rail">Launch from the rail</a><a class="btn" href="/science/getting-there/">The real trip to Earth</a></p>

At the dock or the rail, press B to launch. From anywhere in Space mode, B opens the vehicle hangar: 3 for the racer, 7 for the shuttle at the dock, 9 for the shuttle on the rail.

## Roadster: a sports car on a spinning floor {#roadster}

{% shot "gm-roadster-cockpit" "The Roadster's cockpit on an Arbor street. The right-hand dial reads effective tyre load, which is the number a driver here watches." %}

The Roadster is an electric two-seat sports car that you board on any street. The floor of a rotor moves at 157 m/s, so a car driving spinward weighs more and a car driving the other way weighs less: 2.48 g at 325 km/h spinward, 0.18 g at the same speed antispinward. Tyre grip follows the weight, so it launches to 100 km/h in 1.6 s spinward and 2.2 s against the spin. {% basis "design" %}

A suction fan holds the car on the road, upside down included, until it runs hot, and cold-gas jets steer it while it is in the air. Assisted mode keeps the felt weight between 0.5 g and 2.0 g by capping speed; manual mode removes the cap and lets the road run out under you.

{% shot "gm-roadster-night" "At night the dials light up and street lamps pool along the road. Press O for headlights." %}

What to try:

- **Take it round the ring.** The five arterials run the full 15.7 km ring at the top-speed route. Drive both ways and watch the tyre-load dial.
- **Go off road.** The Brook Park lawns and gravel paths are drivable at a fraction of the grip, and the brook has a shallow ford.
- **Use the fan.** Hold E and the car is pulled onto the road, which helps most where you weigh little. It cuts out when hot.
- **Crash it.** Hit something hard and the body dents, then breaks into tiers of damage. Hold R to recover.

<p class="game-actions"><a class="btn btn--primary" href="/explore/?mode=explore&roadster=drive">Take the Roadster out · 3D</a><a class="btn" href="/science/driving/">Why speed changes your weight</a></p>

Four bays hold two cars each, on the hero street, at Brook Park and on two points of the ring arterials, and more are parked along the streets. Walk up to one and press G to get in; G again when nearly stopped gets you out. From anywhere, B opens the vehicle hangar and 1 puts you in the nearest car.

## More vehicles {#more-vehicles}

Nine more to fly and sail. The quadcopter, Lantern, freighter and courier open in the vehicle hangar, ready to launch; the other five links go straight to the vehicle.

{% cards %}
/explore/?viewpoint=pedal-glider-lake | Pedal glider | A 34 m wing driven by the pilot's legs, low over the lake off South Shore Beach. | vh-pedal-glider
/explore/?viewpoint=icarus-glider | Swift | A personal wing for Icarus Hall, where you weigh 0.16 g and land on the green. | vh-swift
/explore/?viewpoint=icarus-heron | Heron | Flapping wings beaten by your own legs. At 0.16 g that is enough to climb. | vh-heron
/explore/?mode=explore&balloon=fly | Hot-air balloon | Burn to climb, then pick the height where the wind goes your way. | vh-balloon
/explore/?mode=explore&viewpoint=residential-street&garage=quadcopter | Quadcopter | A four-rotor air taxi that takes off straight up from the terrace helipad. | vh-quadcopter
/explore/?viewpoint=sailboat-lake | Kestrel sailboat | A 4.2 m single-handed dinghy on the lake, in a ten-knot breeze. | vh-sailboat
/explore/?mode=explore&viewpoint=residential-street&garage=cutter | CC-01 Lantern | The Guard's 94 m response cutter, on six main engines from berth G1. | vh-cutter
/explore/?mode=explore&viewpoint=residential-street&garage=freighter | Lunar freighter | A 260 m cargo ship. Release the clamps at Pier P1 and drop clear. | vh-freighter
/explore/?mode=explore&viewpoint=residential-street&garage=courier | Courier Dunlin | A 12.6 m station courier. Back out of port S1 on thrusters, then light the engine. | vh-courier
{% endcards %}

## Six toys {#toys}

Each one is a question with a number you can change, and a place in the city where you can stand and see it.

{% cards discover %}
/discover/ground-curves-up/ | Walk a street that climbs into the sky
/discover/train-weight/ | Ride a train that changes your weight
/discover/above-the-sky/ | Ride up through the sky and get lighter
/discover/cooling-in-vacuum/ | Cool a city of a million in vacuum
/discover/hull-breach/ | Hole the hull and time the leak
/discover/why-not-spin/ | Try to turn a spinning space station
{% endcards %}

## Controls {#controls}

The racer and the shuttle share one layout. The glider flies like a small aircraft. Press ? in the simulation for every key in every mode.

| Key | Glider | Racer and shuttle |
| --- | --- | --- |
| Mouse | look around | point the nose |
| W / S | nose up / down | burn / brake |
| A / D | turn | slide left / right |
| Space / C | power up / down; hold Space on the road to take off | slide up / down |
| Q / E | rudder | roll |
| Arrows | nose (up is up) and turn | pitch and yaw |
| Shift | airbrakes, wheel brake | double the turn rate |
| X | | space brake: turn round and stop |
| F | flare | racer: flare; shuttle: arrays |
| R | drop the ball | hold to relaunch |
| T | assisted / manual | assisted / manual |
| Y | cockpit / chase view | cockpit / chase view |
| B | board or stow | launch, or open the hangar |

The Roadster uses W and S to accelerate and brake, A and D to steer, Space for the handbrake, E for the suction fan, Shift for the air jets, T for assisted or manual, Y to change view, O for headlights and G to get in or out.

On a phone or tablet the simulation shows a thumb stick and buttons for each vehicle instead.

## How each one works

{% cards discover %}
/science/gliding/ | Flying in a spinning world | Why flying backward fast enough makes your weight disappear, and where a dropped ball really goes. | sci-glider-over-city
/science/racing/ | Racing where there is no air | What a corner costs, why the tanks set the top speed and how the racer is built. | sci-racer-closeup
/science/driving/ | Driving on a spinning floor | Why a car weighs 2.48 g one way and 0.18 g the other, and how the suction fan holds it down. | sci-grav-park
/science/getting-there/ | Getting there from L5 | The launcher, the five-day fall to Earth orbit and the skyhook that the shuttle hands its passengers to. | sc-shuttle-bay-external
{% endcards %}
