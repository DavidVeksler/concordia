---
title: "What is above the sky in a rotating space habitat?"
titleSuffix: false
h1: "Ride up through the sky and get lighter"
question: What is above the sky?
discover: true
description: "From the street the sky looks like a sky. Ride the ascender through it 800 m up and it turns into lit machinery, with the rest of the rotor opening out above. See what hangs across the interior."
lead: "From the street the sky looks like a sky. The ascender takes you through it 800 m up, and it turns out to be machinery: lit panels on frames, with the whole width of the rotor opening out above."
hero: sky-breakthrough
order: 3
updated: 2026-12-15
related:
  - /science/light-and-sky/
  - /places/ascenders-and-sky/
ogImage: /site/toys/above-the-sky-og.jpg
ogImageAlt: "Ride up through the sky and get lighter: a toy from Concordia, a city in space"
---

## Predict

{% predict "You ride the ascender up through the artificial sky. What fills the view once you are above it?" correct=2 %}
Stars
The far side of the city, upside down
Empty vacuum
---
The far side of the city, upside down. Above the sky the rotor opens out to its full 5 km width, and the opposite floor faces you across the air with its streets and towers pointing at the axis.
{% endpredict %}

## Observe

Open the breakthrough view. The cabin has just passed through a permanent opening in the sky, and the sky panels, the open interior and the opposite city come into view.

{% explore viewpoint="artificial-sky-breakthrough" %}

{% shot "sci-sky-from-above" "Above the sky, from the upper city: the opaque back of the panels, with process vaults, nutrient vessels and grow galleries on the frame." %}

## Explain

The sky is a ceiling of lit panels about 750 m up, built to look like open air from the street. From below it is opaque, so from the street you cannot see past it. Each ascender tower passes through a permanent round opening, 140 m across, ringed by a lit drum, and the cabin slides through. {% basis "design" %}

Above the panels the picture changes. You see frames, maintenance paths and stay cables, then the rest of the cylinder. The air above the sky is the same air as the air below it, because openings in the ceiling connect both regions. The far side of the rotor is 4,250 m from the sky and 2,500 m from the axis, a second city whose floor faces yours. It reads as upside down because its down points away from you, toward the outer wall behind it. {% basis "physics" %}

Weight is already falling as you rise. At the sky you weigh 0.70 g. Weight falls to zero at the axis, where you float. The sky panels block the view of the far side until the ascender rises above them. {% basis "design" %}

{% deeper "How far is the far side?" %}
Distances along a diameter of the rotor, which is 5,000 m across at the ground.

{% eq %}
sky (r = 1,750 m) to the far ground = 1,750 + 2,500 = 4,250 m
axis to the far ground = 2,500 m
gravity at the sky = 0.0626² × 1,750 / 9.81 = 0.70 g
{% endeq %}

The [ascenders and sky](/places/ascenders-and-sky/) page has the tower numbers, and [light and sky](/science/light-and-sky/) explains how the panels make a day.
{% enddeeper %}

## Change a parameter

Slide the height to 750 m and note 0.70 g, the sky. Then slide on to 2,500 m. The ascender covers this climb in about ten minutes.

{% widget "gravity-at-height" "A slider for gravity against height above the ground. At the 750 m sky you weigh 0.70 g, at 1,000 m 0.60 g, and at the axis nothing." %}
