---
title: "The artificial sky of a space habitat"
h1: "Light and the artificial sky"
description: Concordia has no giant windows. Its blue sky is a lit ceiling of panels 750 m up, bright enough for daylight at street level, running days of 10 to 14 hours for 2.2 GW.
lead: Concordia has no big windows. The sky is a ceiling of light panels hung 750 m above the ground, and it is bright enough that the street below sits in daylight. Each rotor runs its own clock and its own weather, with days from 10 to 14 hours long.
nav: science
order: 6
updated: 2026-10-10
related:
  - /science/artificial-gravity/
  - /science/power-and-heat/
  - /places/ascenders-and-sky/
banner: sc-residential-street
stepIn: residential-street
---

## Why there are no windows

The hull needs thick shielding. Its outer layers are regolith and slag cassettes, because that mass is what stops radiation and debris. A window big enough to light a city would be a hole in that shield. It would also face a Sun that sweeps around the rotor once every 100 seconds, flashing across the floor instead of lighting it. {% basis "physics" %}

So the shell stays opaque, and the city is lit from inside. The {% term "artificial sky" %} hangs about 750 m above the ground, give or take 50 m, as a light, segmented, replaceable structure. It is not a pressure boundary: the air above it is the same air as below. At that height your {% term "apparent weight" %} is about 70 percent of what it is on the ground.

{% shot "sci-sky-noon" "Noon under the sky of Tsiolkovsky (Rotor 1)." %}

## A ceiling that glows

From the street, the sky looks like a plain blue sky. From above it is a membrane of 8 m cassettes with a light emitter every 25 mm, about 43 billion emitters per rotor, over 27.1 km² of surface. As a display, it lets operators choose the colour, brightness and time of day. {% basis "challenge" %}

{% facts %}
1,050 cd/m² | average sky brightness | design
3,000 lx | light on the ground | design
27.1 km² | glowing membrane per rotor | design
2.2 GW | average power, all four rotors | design
{% endfacts %}

The design illuminance is 3,000 lux. An overcast day is about 1,000 lux outdoors and full daylight in the shade about 10,000. Good office lighting is 500. {% basis "physics" %} Your street sits between the two outdoor figures, with a sky that is brightest at the horizon (about 1,300 cd/m²) and dimmer overhead (about 700).

Representing the Sun requires a different scale. A true-size Sun, half a degree wide, drawn at the membrane's brightness would add only 7 lux. So the sun is a broad patch instead: 18 degrees wide and 143 m across on the membrane. This patch represents the Sun in the displayed sky. {% basis "design" %}

{% shots "sci-park-noon" "The same lawn at noon. The sky is a display, so the operators choose its colour and brightness." "sci-sky-evening" "And in the evening. Nothing in the park moved: only the light from the ceiling changed." %}

{% explore viewpoint="artificial-sky-breakthrough" %} {% explore viewpoint="residential-street" %} {% explore chapter="ascender" label="Ride up through the sky" %}

## Through the sky

{% diagram "sky-section" "The illuminated face lights the street. Above its opaque backing, farms and services share the same air." %}

## Days, weather and the clock

Each rotor runs its own local clock, offset 6 hours from its neighbours. Daylight lasts 12 hours in Tsiolkovsky, 14 in Noordung, 10 in Bernal and 12 in O'Neill, so a long summer-like day and a short winter-like one are always somewhere on the station. The station clock itself keeps a 24 hour day of 86,400 seconds. {% basis "fiction" %}

The sky has five weather types: clear, fair-weather cumulus, broken cloud, overcast and hazy cirrus. There is no rain. Clouds are drawn on the membrane. Along a street the sky is visible only above about 35 degrees of elevation, because buildings fill the rest.

{% shot "sci-sky-from-above" "The other side of the sky: process vaults and grow galleries above the opaque backing." %}

## Four local days

{% diagram "rotor-daylight" "Relative daylight schedules spread the demand for lighting. Dawn placement is illustrative." %}

## What it costs

At noon one rotor's sky draws 1.5 GW. Because the four rotors run their days 6 hours apart, the total averages 2.2 GW and never goes above 2.6 GW. All of it ends as heat, and the sky's share is rejected by about 1.2 km² of radiator at 450 K (see [power and heat](/science/power-and-heat/)). Against a station built for 20 to 25 GW of average demand at first, the sky uses about a tenth of its power. {% basis "design" %}

Four round openings, each 140 m across, pass the ascender towers through the membrane, and every pier crosses it through a fitted 57 m eye. That is where you break through the sky and see the machinery behind it.

{% deeper "Where the numbers come from" basis="physics" %}
One rotor's membrane is 27.1 km², and 1.5 GW over that area is 55 W/m² of electrical input. The emitters are 25 mm apart, so 27.1 × 10⁶ m² ÷ (0.025 m)² = 4.3 × 10¹⁰ of them.

A uniform ceiling of brightness L that fills the whole hemisphere overhead lights the floor to π × L, which is 3,300 lx for the 1,050 cd/m² average. Here the sky fills 1,750 ÷ 2,500 = 0.70 of the view, weighted by angle, and the city curving up on both sides fills the rest. Light the city returns adds about 30 percent, so the ground gets 3,300 × 0.70 × 1.3, about 3,000 lx.

Overall efficiency is the light delivered divided by the power drawn. The ground is 38.8 km² and gets 3,000 lx, so it receives 3,000 × 38.8 × 10⁶ = 1.16 × 10¹¹ lm. At 1.5 GW that is 78 lm/W for the whole system, panel to ground.

| Item | Value |
| --- | --- |
| Sky altitude | 750 m (700 to 800 m) |
| Mean luminance | 1,050 cd/m² |
| Zenith / horizon | 820 / 1,520 cd/m² |
| Ground illuminance | about 3,000 lx |
| Power per rotor at noon | 1.5 GW |
| Four rotors, 6 h apart | 2.2 GW average, 2.6 GW peak |
| Sun patch | 18 degrees, 238 m |
{% enddeeper %}

<!-- facts: section 4 (Windows and the artificial sky), section 5 -->

{% sources %}
- Engineering ToolBox, "Illuminance: Recommended Light Levels" (2004, updated): office 500 lx, overcast day about 1,075 lx, full daylight about 10,750 lx. [engineeringtoolbox.com](https://www.engineeringtoolbox.com/light-level-rooms-d_708.html)
- Concordia engineering specification, section 20, and the artificial-sky design note: sky altitude, emitter pitch, luminance, power and day lengths.
{% endsources %}

{% shot "sc-artificial-sky-breakthrough" "One of the four apertures in the membrane, where an ascender tower passes through. Above the glow you see the trusses and stay cables that hold the sky up." %}
