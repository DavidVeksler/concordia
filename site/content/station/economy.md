---
title: "Who pays for a space city? Concordia's economy"
h1: "Who pays for Concordia"
crumb: Economy
description: "No trend line from the 2020s builds a two-billion-tonne city by 2045. Here is what changed, who paid, what Concordia sells, why it sits at L5 and who lives here."
lead: "Concordia's 1.8 billion tonnes took ten years to build using self-replicating industry, financed by the wealth of an automated Earth. Its factories need few workers. Residents own shares in the station and receive part of its energy revenue."
nav: station
order: 6
hero: st-solar-infrastructure
ogShot: pl-capital-exchange
updated: 2026-11-21
related:
  - /why-space/
  - /places/capital-quarter/
  - /station/building-concordia/
  - /science/power-and-heat/
  - /station/by-the-numbers/
---

## Why the construction needs different assumptions

The launch prices, construction rates and workforces of the 2020s cannot support this construction schedule, whether completed by 2045 or by 2100.

<!-- facts: section 16 -->

Concordia weighs about 1.8 billion tonnes. That is nearly as much as all the world's steelworks poured in 2024, 1.88 billion tonnes. {% basis "physics" %} Material started arriving at L5 in the mid 2030s and the fourth rotor reached full spin in 2044, so the station went up in about ten years: about 180 million tonnes a year, almost half a million tonnes a day, in vacuum, 384,400 km from the nearest steelworks. {% basis "fiction" %}

Launched from Earth, even at the 2030s price of about $100 per kg delivered to L5, that mass costs about $180 trillion ([the arithmetic](/station/building-concordia/)). Built by hand, it needs hundreds of thousands of workers in space before there is anywhere for them to live.

## The technologies and financing assumed

**Machines that build machines.** Artificial general intelligence arrived in 2030. About three years later a seed factory of about a thousand tonnes reached L5. Its first products expanded its manufacturing capacity. Twenty-one doublings take a thousand tonnes to about two billion. In about ten years that requires doubling every five or six months. The story assumes AI-designed {% term "self-replicating factory" "self-replicating factories" %} that build and repair their successors at this rate. {% basis "fiction" %}

Once machines make machines, a kilogram in space costs about what the energy to make it costs. Assume about 30 MJ to dig, refine and shape a kilogram of mixed regolith and asteroid metal. That is about 8 kWh, under 10 cents at a cent per kWh of space solar. {% basis "design" %} The construction years drew about 170 GW on average, roughly seven times what the finished city uses today. Building Concordia was the biggest power customer it ever had.

**Capital from automation.** When most work on Earth was automated, income moved from wages to the owners of machines, energy and land. The companies that built artificial intelligence and their founders accumulated unprecedented capital. Expanding their computing capacity required more electricity. On Earth, permitting and grid connections take years, and nuclear plants a decade to build. Space-based panels offer continuous sunlight. {% basis "fiction" %}

So Concordia began as a chartered, for-profit venture with no fixed payback date. Its founders bought a power base off Earth, the way aluminium smelters once built their own dams.

## What Concordia sells

{% shot "st-radiator-field" "Radiators at the stationary shell. Heat, not sunlight, limits how much computing can run in space." %}

1. **Energy and computation.** Fields of solar platforms with computers behind them, built from local material, draw about 200 GW: eight to ten times the city's own 20 to 25 GW. Earth sends the chips; Concordia makes everything heavy around them: panels, structure, shielding and radiators. Heat is the real limit: in vacuum a computer sheds heat only by glowing it away through a {% term "radiator" %}. {% basis "design" %}
2. **The next build.** The yards' biggest customer is whatever gets built next: more platforms, more radiators, more ships, and in time another station.
3. **Land.** The builder owns the ground and floor space it creates and leases it, a version of {% term "land value capture" %}: the way some cities pay for a railway by owning the land around its stations.
4. **Ships and propellant.** The shipyard and the tank farm serve traffic across cislunar space and beyond ([why space](/why-space/)).

**Computation is sold over data links.** Beaming power to Earth needs a receiving field kilometres across and loses energy at both ends. Running computations here and sending the results by laser uses little transmission energy. NASA's lunar laser test sent 622 megabits per second from lunar orbit in 2013, and its TBIRD cubesat reached 200 gigabits per second from low orbit in 2022. {% basis "physics" %} Training, rendering and long simulations can tolerate a few seconds of delay. [Why build data centers in space](/research/data-centers-in-space/) works through the costs, with a calculator.

{% explore viewpoint="solar-infrastructure" label="See the solar platforms" %} {% explore viewpoint="radiator-field" %}

## Inside a compute platform

<!-- facts: section 16 (compute platform rows) -->

Each of the 140 platforms is a 4.2 km² solar blanket with its computers and radiators attached, and every watt follows one path. Sunlight becomes 1.43 GW of electricity at 340 W/m². The pods turn it into computation, and the computation ends as heat. Ammonia loops carry the heat to the radiator wings, which shed it as infrared at 330 K, 1,210 W/m² of panel. {% basis "physics" %} A vacuum has no other exit, so the radiators size a platform as much as the arrays do: 1.2 km² of panel, 1.25 km² once the wall's view of the blanket is paid for. {% basis "design" %}

{% diagram "compute-platform" "Four levels from platform to rack equivalent, and the path every watt takes from sunlight to space. Schematic, not to scale." %}

**The hierarchy.** A platform holds 4 clusters. A cluster holds 13 pods of 25 MW, so 325 MW. A pod holds 208 rack equivalents of 120 kW each. A rack equivalent is a unit of power and volume, about 1.7 m³ with 72 accelerators in it, and the unit a cartridge swap handles. The field holds 109 million accelerators. {% basis "design" %}

**Why pods are small.** Today's fastest accelerator links move 1.8 terabytes per second per chip, a rate that only metres of copper or fibre can carry. {% basis "physics" %} So the 13 pods of a cluster sit together in one frame 50 by 80 m, and no pod is more than 35 m from its centre. Each pod is 10 × 10 × 14 m inside, behind 0.56 m of regolith shielding on every face. Computation takes little room; power and heat take the rest. Clusters link by fibre along the spine and platforms link by laser. {% basis "design" %}

**Why radiators are many and segmented.** A cluster owns two wings of 20 panels, and every panel is its own sealed loop: 160 panels on a platform. A micrometeoroid that punctures one closes that loop and costs 2.5 percent of its cluster's cooling, not the cluster. A robot on a rail patches the panel. NASA Glenn's analysis of heat-pipe radiators finds the same for segments: a puncture costs only the punctured segment, and the redundancy lets each wall be thinner. {% basis "physics" %} The wings stand in one wall 440 m off the compute spine, edge-on to the Sun, so they see little of the blanket and look black in sunlight. {% basis "design" %}

{% shot "sc-compute-cluster" "One cluster from 400 m: 13 pods of 25 MW in a frame 50 by 80 m on the spine, the coolant headers running 440 m out to the black radiator wall, the sunlit blanket on the other side." %}

{% explore viewpoint="compute-cluster" label="Go to a cluster" %}

**Why 330 K.** Hotter chips shrink the radiator. At 360 K the flux is 1,714 W/m² and a platform needs 0.83 km² of panel instead of 1.18. But a chip lasts 12.1 years at 330 K and 2.0 years at 360 K. A field that replaced its chips every two years would spend its output on shipments from Earth, so the field runs at 330 K. {% basis "design" %}

**What it does.** The field sits at L5, 2.56 seconds from Earth there and back. It trains models in batches and does work that belongs in space; a live conversation with Earth is not its job. {% basis "design" %}

## Why L5

{% shot "st-earth-moon-context" "Concordia at L5 with Earth and the Moon in view. Every message to Earth takes 1.28 seconds each way." %}

The design selects this region for its access to lunar material and room for expanding infrastructure. The alternatives have different advantages and constraints.

| Orbit | Good for | Why not the city |
| --- | --- | --- |
| Earth-Moon {% term "L5" %} region | Room for a station, power fields, depots, parked asteroids and the next build; a short haul from the Moon | 1.28 seconds to Earth, a 5-day trip home |
| Near the Moon | A single yard close to lunar material | Little room for a cluster of objects kilometres across |
| Geostationary | A quarter-second round trip to Earth | Deeper in Earth's gravity for lunar material, crowded and regulated |
| Low Earth orbit | The shortest delay for computing | Drag, debris, no material, and 1.8 billion tonnes over people's heads |

The cost is delay: 2.56 seconds for a round trip, so a live call to Earth feels like a bad satellite phone.

## Follow the revenue

{% diagram "economy-flows" "The story’s business model: customers fund maintenance, expansion and resident dividends. Arrow widths do not show financial shares." %}

## Who lives here

The automated fabrication lines, mines and yards need hundreds of people to direct and maintain them. Most of the 400,000 residents live here for reasons beyond factory employment. {% basis "fiction" %}

They are owners, the people who direct fleets of AI systems for them, their families, and people who moved for the life. Every resident also holds a share: part of the energy revenue is paid to each of them as a dividend, the way Alaska shares its oil money. {% basis "fiction" %} Two rotors carry the money: Noordung (Rotor 2) is the capital quarter, with the [Exchange, Charter Hall and the Court](/places/capital-quarter/), and O'Neill (Rotor 4) holds the estates. On a habitat the scarcest luxury is open ground under the sky, so the richest districts are lakeside streets with large plots, while the megaframe carries density overhead.

{% shot "st-district-skyline" "A district of Tsiolkovsky (Rotor 1). Open ground is the scarce thing here; the megaframe carries the city's density overhead." %}

{% explore viewpoint="district-skyline" %}

## Charter and law

The 1967 Outer Space Treaty makes each state answer for its nationals' activities in space, including private ones, which need "authorization and continuing supervision". {% basis "law" %} Concordia is chartered in Bermuda, a British territory with a long-established ship registry. {% basis "fiction" %} Britain's 1986 Outer Space Act was extended to Bermuda in 2006, with its Governor granting the licences, so under the treaty the United Kingdom answers for anything Bermuda licenses. {% basis "law" %} Inside, markets run on top of a strict physical constitution, and the systems that keep the air and the spin are run by their own control machines, answerable to a residents' authority, not the developer ([safety](/science/safety/)). Who owns the station, who decides, who judges and what nobody can sign away is set out on the [governance page](/station/governance/).

{% deeper "The arithmetic" %}
Construction rate, from the canon schedule (material from the mid 2030s, fourth rotor at full spin in 2044):

{% eq %}
1.77 × 10^12 kg / 10 years ≈ 1.8 × 10^11 kg a year
≈ 485,000 t a day
1.77 × 10^9 t / 1.88 × 10^9 t ≈ 0.94 years
of world crude steel (2024)
{% endeq %}

Doublings from a 1,000 t seed:

{% eq %}
1.77 × 10^12 kg / 10^6 kg ≈ 2^20.8
10 years / 21 ≈ 5.7 months a doubling
(4.6 months over 8 years)
{% endeq %}

Energy, assuming 30 MJ per kg:

{% eq %}
30 MJ = 8.3 kWh ≈ $0.08 at $0.01/kWh
1.77 × 10^12 kg × 3 × 10^7 J/kg
/ 3.16 × 10^8 s ≈ 168 GW for ten years
{% endeq %}

Compute field at 200 GW, at the station's 340 W/m² delivered:

{% eq %}
2 × 10^11 W / 340 W/m² ≈ 588 km²
588 km² / 4.2 km² ≈ 140 platforms
Radiator at 330 K, ε 0.9, two faces:
2 × 0.9 × σ × 330^4 ≈ 1.21 kW/m²
1.43 GW / 1.21 kW/m² ≈ 1.2 km² a platform
{% endeq %}
{% enddeeper %}

{% sources %}
- worldsteel, "December 2024 crude steel production and 2024 global crude steel production totals", 2025 (1,882.6 million tonnes in 2024): [worldsteel.org](https://worldsteel.org/media/press-releases/2025/december-2024-crude-steel-production-and-2024-global-totals/).
- NASA, Lunar Laser Communications Demonstration (up to 622 Mbps from lunar orbit, 2013): [nasa.gov](https://www.nasa.gov/mission/lunar-laser-communications-demonstration-llcd/).
- MIT Lincoln Laboratory and NASA, "Operations and Results from the 200 Gbps TBIRD Laser Communication Mission", 2023: [ntrs.nasa.gov](https://ntrs.nasa.gov/citations/20230007959).
- NVIDIA, GB200 NVL72 (72 GPUs per liquid-cooled rack; fifth-generation NVLink at 1.8 TB/s per GPU): [nvidia.com](https://www.nvidia.com/en-us/data-center/gb200-nvl72/). The DGX user guide gives the rack power, about 120 kW: [docs.nvidia.com](https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html).
- A. J. Juhasz, NASA Glenn, "Mathematical Analysis of Space Radiator Segmenting for Increased Reliability and Reduced Mass", NASA/TM-2001-210949, 2001: [ntrs.nasa.gov](https://ntrs.nasa.gov/citations/20010069503).
- Treaty on Principles Governing the Activities of States in the Exploration and Use of Outer Space, 1967, Article VI (NASA history copy): [nasa.gov](https://www.nasa.gov/history/SP-4225/documentation/cooperation/treaty.htm).
- The Outer Space Act 1986 (Bermuda) Order 2006, S.I. 2006/2959: [legislation.gov.uk](https://www.legislation.gov.uk/uksi/2006/2959/made).
- Alaska Department of Revenue, Permanent Fund Dividend Division: [pfd.alaska.gov](https://pfd.alaska.gov/).
- Gerard K. O'Neill, "The Colonization of Space", Physics Today 27(9), September 1974: [physicstoday.aip.org](https://physicstoday.aip.org/features/the-colonization-of-space).
{% endsources %}
