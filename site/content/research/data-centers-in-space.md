---
title: "Data Centers in Space: SpaceX Starmind Explained"
h1: "Can data centers in space compete with Earth?"
crumb: Data centers in space
description: "The FCC authorized up to one million SpaceX Starmind satellites. See what astronomers warn about and test when orbital data centers could compete with Earth."
lead: "The FCC authorized SpaceX to deploy up to one million Starmind satellites for AI computing. Astronomers warn that the constellation could disrupt observations. Concordia’s cost model tests what it would take for orbital compute to compete with data centers on Earth."
nav: science
order: 52
updated: 2026-11-28
hero: dc-pods
ctaViewpoint: compute-pods
ctaLabel: Fly into a compute cluster
schema: TechArticle
about: Space-based data centers
faq: faq
ogImage: /site/og/data-centers-in-space.jpg
ogImageAlt: "3.3 times: the baseline model's cost of a kilowatt-year of computing in orbit at 2026 prices, against the same kilowatt-year on the ground."
webApp:
  name: Orbital compute cost calculator
  anchor: calculator
  description: "Compares the levelized cost of one kW-year of computing on the ground and in orbit, with chip retirement ages computed on both sides. Inputs include launch price, radiator temperature, efficiency gains, space-made mass and a terrestrial power ceiling."
related:
  - /station/economy/
  - /science/power-and-heat/
  - /discover/cooling-in-vacuum/
  - /why-space/
---

[FCC timeline](#spacex-starmind-fcc-approval) · [Astronomy concerns](#starmind-astronomy) · [Cost comparison](#short-answer) · [Calculator](#calculator)

## What did the FCC approve for SpaceX Starmind? {#spacex-starmind-fcc-approval}

On November 25, 2026, the FCC conditionally authorized SpaceX to deploy and operate up to one million Starmind satellites in low Earth orbit, at altitudes of 500 to 1,002 km. The satellites are designed to use optical links. The order authorizes backup and emergency radio links for telemetry, tracking, and command. The FCC deferred a waiver request that would allow disposal into other orbits instead of atmospheric reentry. [FCC order DA 26-1273, grant and conditions 1 and 4](https://eu-assets.contentstack.com/v3/assets/blt23eb5bbc4124baa6/bltf4cdf2af47159e12/6b071c5f5506bb38bca5b0ec/FCC_report_and_order_on_SpaceX_Starmind_AI_constellation_11-25-2026.pdf).

The license sets these deadlines for satellites to be in their assigned orbits and operating under the authorization. [FCC order, condition 10](https://eu-assets.contentstack.com/v3/assets/blt23eb5bbc4124baa6/bltf4cdf2af47159e12/6b071c5f5506bb38bca5b0ec/FCC_report_and_order_on_SpaceX_Starmind_AI_constellation_11-25-2026.pdf).

| License deadline | Operational satellites |
| --- | ---: |
| November 25, 2033 | 1 |
| November 25, 2035 | 100,000 |
| November 25, 2038 | 500,000 |
| November 25, 2040 | 1,000,000 |

## Why are astronomers concerned about a million Starmind satellites? {#starmind-astronomy}

- **Optical and infrared observations.** Sunlit satellites can leave trails in telescope images. The American Astronomical Society (AAS) also warns that waste heat from the satellites could interfere with sensitive infrared observations. The FCC relied on SpaceX’s commitment to coordinate with the National Science Foundation and added no optical astronomy conditions.
- **Radio astronomy.** AAS warns that both deliberate transmissions and unintended radio emissions can interfere with faint astronomical signals. The order restricts the authorized backup transmissions and requires SpaceX to avoid harmful interference.
- **Collisions and orbital debris.** More satellites mean more close approaches to track. SpaceX committed to collision avoidance and controlled deorbiting. The order requires twice-yearly reporting on close approaches, mitigation actions, and reentries.
- **Launch and reentry pollution.** AAS and the European Southern Observatory (ESO) warn about the cumulative atmospheric effects of launching and disposing of a fleet this large. The FCC declined to require further environmental review under the National Environmental Policy Act and noted the FAA’s role in reviewing launch impacts.

[AAS response, November 25](https://aas.org/press/spacex-data-center-fcc-approval) · [ESO response, November 26](https://www.eso.org/public/news/eso2614/) · [FCC order, conditions 3–6 and sections III.C–D](https://eu-assets.contentstack.com/v3/assets/blt23eb5bbc4124baa6/bltf4cdf2af47159e12/6b071c5f5506bb38bca5b0ec/FCC_report_and_order_on_SpaceX_Starmind_AI_constellation_11-25-2026.pdf)

{% callout "How to read this page" %}
The analysis is present-day and sourced; the numbered sources (SD1 and on) are listed in [the method section](#method). Cost ratios are outputs of the page's model for stated inputs, not measured costs. Boxes marked **Fiction** are excerpts from Concordia, a space city set in 2045, and every number in them comes from the calculator's Concordia preset. To test the numbers yourself, [jump to the calculator](#calculator). The screenshots are Concordia's compute field as drawn in the simulation, and each one has a link that flies you to the same view, with the part's card open; [the tour](#see-it) lists them all.
{% endcallout %}

## Do data centers in space make sense? {#short-answer}

Not yet. In this page's baseline model, built from 2026 prices, a kilowatt-year of computing costs about 3.3 times as much in orbit as on the ground. That is a modelled ratio, not a measured one: nobody runs an orbital data center at scale, and the model leaves out communications, insurance and radiation damage beyond what heat does. In the model, orbit competes when launch falls to a few hundred dollars per kilogram, chips get cheaper, chips in orbit stay in service about as long as chips on the ground, and the ground runs short of sites and power. The last condition decides when the others matter.

The orbital case rests on a property of some computing work. A steel mill or a chip fab ships tonnes of product. A training run, a render or a simulation returns results that are small next to the energy used to compute them, and a laser link can carry them. Not every workload fits: uploading training data, moving model checkpoints and serving interactive users need far more bandwidth, and the model does not price the link. The inputs are electricity, heat rejection and a link. Space supplies the first and makes the second hard.

{% diagram "oc-launch-cost" "Changing only the launch price from $3,000 to $200 per kg cuts the modeled cost of orbital compute from 3.3 to 1.3 times Earth’s. The model uses the Today preset on both runs. This is a sensitivity test for orbital compute generally." compact=true %}

[Test the launch-cost assumption](#calculator). Choose **Today** and change **Launch price to LEO** from $3,000/kg to $200/kg.

## Who is building data centers in space in 2026? {#state-of-play}

- **Starcloud** (formerly Lumen Orbit) launched the 60 kg Starcloud-1 on 2 November 2025 carrying an Nvidia H100, which Nvidia called the first data-center-class GPU in space (SD13, SD14). In February 2026 it applied to the FCC for up to 88,000 satellites in sun-synchronous orbit (SD15).
- **SpaceX** received a [conditional FCC authorization for Starmind](#spacex-starmind-fcc-approval) on November 25 (SD57). SpaceX says the system could deliver on the order of 100 kW of power per tonne allocated to computing (SD17). Its first design, AI1, is meant to average 120 kW of computing, 150 kW at peak, on 110 m² of radiators (SD49). The satellite bus SpaceX flies today, generation by generation, is in the [Starlink satellite anatomy sheet](https://cheatsheets.davidveksler.com/starlink-satellite-anatomy.html?utm_source=concordia&utm_medium=referral&utm_campaign=cheatsheets_crosslink&utm_content=dc-space-state-of-play#v3-size).
- **Blue Origin** applied to the FCC on 19 March 2026 for Project Sunrise, up to 51,600 satellites in sun-synchronous orbit at 500 to 1,800 km (SD51).
- **Google's Project Suncatcher** plans two prototype satellites with Planet by early 2027. Google estimates that a panel in the right orbit collects up to eight times the energy of one at mid-latitudes on Earth (SD18, SD19).
- **The critics** argue from today's costs. Engineer Andrew McCalip's public model put a 1 GW orbital facility at about three times the ground cost over five years: $51 billion against $16 billion in the version IEEE Spectrum reported in February 2026, chips excluded (SD22, SD23). Others point to radiator area, radiation, and chips that are obsolete before a satellite pays back (CA1 to CA5). A November 2026 roadmap for the Innovation for Cool Earth Forum, led by David Sandalow at Columbia, finds orbital data centers technically feasible but warns that one gigawatt of its reference satellites would need about one Starship-sized launch a week for as long as it runs (CA8).

The funded players argue that low Earth orbit works this decade. The critics show that it does not at today's prices. This page asks a third question: under what conditions do the critics stop being right?

## How do you power and cool a data center in space? {#physics}

**Power is easy.** Above the atmosphere sunlight delivers 1,361 W/m² with no cloud or night (SD7). A dawn-dusk sun-synchronous orbit keeps panels lit almost all year; a high orbit or a Lagrange point keeps them lit almost all the time. How a flight satellite's arrays, batteries and power distribution fit together is in the [power section of the Starlink anatomy sheet](https://cheatsheets.davidveksler.com/starlink-satellite-anatomy.html?utm_source=concordia&utm_medium=referral&utm_campaign=cheatsheets_crosslink&utm_content=dc-space-physics-power#power).

**Cooling is the hard part.** A ground data center dumps heat into air or water, and the point at which air stops working is in the [cooling thresholds sheet](https://cheatsheets.davidveksler.com/datacenter-cooling-thresholds.html?utm_source=concordia&utm_medium=referral&utm_campaign=cheatsheets_crosslink&utm_content=dc-space-physics-cooling#regimes). In vacuum there is nothing to carry it away, so every watt the chips use must leave as infrared light from a {% term "radiator" %}. Radiated power follows the Stefan-Boltzmann law:

{% eq %}
P / A = 2 × ε × σ × T⁴     (two faces, σ = 5.67 × 10⁻⁸ W/m²/K⁴)
{% endeq %}

### Is space cold enough to cool computers? {#is-space-cold}

Space is cold, but it is also empty, and emptiness insulates. The 3 K background helps only as a sink for radiation. What matters is how hot the radiator can run. A panel at 330 K (57 °C) with emissivity 0.9, radiating from both faces, sheds about 1,210 W/m². A solar array at 25 percent system efficiency turns the 1,361 W/m² of sunlight into about 340 W/m² of electricity, so the radiator needs about 28 percent of the array's area: 826 m² of radiator against about 2,900 m² of array per megawatt. The ISS radiators, which run near room temperature, reject about 150 to 330 W per m² of panel (SD30). SpaceX's AI1 design, 120 to 150 kW on 110 m², implies 1,090 to 1,360 W/m², either side of this page's design point (SD49).

### How big is the radiator for a megawatt? {#radiator-size}

At 330 K the radiator for 1 MW of chips is about 826 m², an eighth of a football pitch; a gigawatt needs 0.83 km². At 5 kg/m², an aggressive figure for flight radiators, that is 4.1 kg per kW; at the 14 to 17 kg/m² of ISS panels it is about 12 kg per kW (SD28, SD29). How radiators are sized and fouled on real stations is in the [thermal section of the CheatSheets space habitat guide](https://cheatsheets.davidveksler.com/space-habitats-life-support.html?utm_source=concordia&utm_medium=referral&utm_campaign=cheatsheets_crosslink&utm_content=dc-space-radiator-size#thermal-power). Only the electrical power delivered to the chips needs radiating: solar arrays shed their own waste heat.

{% shot "dc-platform" "One platform of Concordia's compute field from 11 km: a 4.2 km² solar blanket delivering 1.43 GW, the compute spine along it and, edge-on beyond, a radiator wall of 1.25 km² at 330 K. The ratio is the one above: about 30 percent of the array's area." %}

Running the radiator hotter shrinks it with the fourth power of temperature: 400 K needs less than half the area of 330 K. The catch is the chips. A 400 K radiator puts the chip junctions near 425 K (152 °C). The H100 is qualified at 87 °C (SD41), and wear-out follows the Arrhenius law: near 350 K each 10 K of extra heat roughly halves a chip's life (SD40).

{% diagram "oc-radiator-trade" "The trade at the heart of orbital computing. A hotter radiator is lighter, but today's chips wear out fast above an 85 °C junction. Chips rated for 150 °C would move the life curve far to the right." %}

## What would make orbital data centers cheaper than the ground? {#conditions}

Six near-term conditions and three longer-range levers, each testable in the [calculator](#calculator). The near-term conditions need cheaper versions of hardware that exists; the levers need technology or infrastructure that does not exist yet.

1. **Cheap launch.** Launch falls to a few hundred dollars per kilogram.
2. **Cheaper chips.** Once launch is cheap, buying the chips is most of the orbital bill, and space qualification marks them up further. What today's accelerators draw and cost is compared in the [AI accelerator comparison](https://cheatsheets.davidveksler.com/ai-accelerator-comparison.html?utm_source=concordia&utm_medium=referral&utm_campaign=cheatsheets_crosslink&utm_content=dc-space-conditions-chips#comparison).
3. **Chips in orbit earn about as long as chips on the ground.** An old chip still computes, but it does less work per watt than a new one, so the model prices a kilowatt-year of new-chip work and computes each side's retirement age from one rule, following Samir Varma (CA1): retire a chip when hosting it costs as much per unit of work as a fresh cycle does on average. A dearer swap keeps chips longer; dearer hosting retires them sooner. At the Today inputs the ground retires its chips at 6.4 years, close to the 5 to 6 years hyperscalers book (SD48), and orbit at 5.6, because hosting in orbit is so expensive. The ground age depends on what used chips fetch: 8.4 years with no resale, 6.4 at the default, 5.2 if a used chip keeps 70 percent of its work value. The ground's cost hardly moves (under 1 percent across that range, since the cost is flat near its lowest point), so the Today ratio stays between 3.25 and 3.28. Orbit retires sooner than the ground unless a 5-year-old chip fetches more than about 20 percent of its price, above the 11 to 19 percent an appraiser gives H100s in its conservative case and inside its moderate case of 19 to 42 percent (SD47). At $200 launch orbit keeps them 8.2 years. What cuts orbital life short is heat: at $200 launch, a 350 K radiator instead of 330 K wears chips out in 3.6 years and raises the ratio from 1.30 to 1.72.

   Varma argues that the orbital bet is a bet that efficiency gains slow down. In the model, slower gains move the weight from the chips, where orbit pays more, to hosting, where orbit can pay less. They help orbit only if its yearly hosting undercuts the ground's by more than the capital charge on its dearer chips, about 9.5 percent of the difference a year at a 10 percent discount rate. The Cheap launch preset misses that (about $1,940 a kW-year against a $1,730 threshold), so stopping efficiency gains raises its ratio from 1.20 to 1.36. The Concordia preset, with locally made hardware, clears it: its ratio is 0.77 at today's pace and 0.66 at the slower 5 percent a year.
4. **Radiation tolerance.** Shielding, error correction and spares must keep failure rates near ground levels without a large price premium.
5. **Workloads that tolerate delay and return little data.** Training, batch inference, rendering and simulation can wait a fraction of a second or a few seconds. Interactive serving stays near its users, and work that moves large datasets needs a link budget the model does not include.
6. **A terrestrial constraint.** Orbit does not need to be cheaper than the ground. It needs to be within the premium the ground would charge if it ran short of sites and power, and able to keep growing if the ground cannot.

Longer-range levers:

7. **Space-made mass.** The heavy parts (arrays, radiators, structure, shielding) are made in space from lunar or asteroid material instead of launched.
8. **High-temperature electronics.** Silicon carbide power switches are rated to a 175 °C junction (SD42). Logic chips that ran reliably that hot would let radiators run hotter and lighter. None exist today.
9. **Servicing.** Something has to replace failed boards: robots, or people living nearby. Nothing services satellites at this scale yet.

The calculator's Today preset shows how the near-term conditions stack in the model. At 2026 prices orbit costs 3.3 times the ground. Cut launch to $200 per kilogram and the ratio falls to 1.3, with the chips now 72 percent of the orbital bill. Add $10-per-watt chips and it is 1.22: cheaper chips help the ground too, which now retires them after 3.8 years. Add a five-cent siting surcharge on ground power and orbit is still 11 percent dearer. In this model the near-term conditions bring orbit within reach of the ground but not below it; a terrestrial constraint does the rest. These are model outputs for one sequence of assumptions, not forecasts.

### What launch price per kilogram is the threshold? {#launch-threshold}

It depends on the chips. In the model, at today's chip and hardware prices no launch price makes orbit cheaper: with free launch, the space-qualified accelerators, power hardware and servicing still cost about $20,000 per kW-year against $17,300 for a whole ground kilowatt. If ground capacity runs out and prices rise 50 percent, today's designs break even at about $470 per kilogram and lighter SpaceX-style satellites, about 11 kg per kW, at about $1,400. The Sandalow roadmap calls developers' claimed weights "beyond currently-proven technology" (CA8). Google projects launch prices below about $200 per kilogram by the mid-2030s (SD21); Falcon 9 costs about $3,000 to $3,600 per kilogram today (SD25). The launch vehicles that set those prices are compared side by side in the [orbital rocket specifications table](https://cheatsheets.davidveksler.com/orbital-rockets-comparison.html?utm_source=concordia&utm_medium=referral&utm_campaign=cheatsheets_crosslink&utm_content=dc-space-launch-threshold#specs).

## How much computing can Earth support? {#ceiling}

Data centers used about 415 TWh of electricity in 2024, about 1.5 percent of the world's total and an average load near 47 GW (SD1). The International Energy Agency's base case more than doubles that to about 945 TWh by 2030, about 15 percent a year; it projects 30 percent a year for AI servers (SD2 to SD4). At that pace 2026 starts near 60 GW. The per-rack, per-GPU and per-megawatt figures behind these totals are in the [AI infrastructure numbers sheet](https://cheatsheets.davidveksler.com/ai-infrastructure-numbers.html?utm_source=concordia&utm_medium=referral&utm_campaign=cheatsheets_crosslink&utm_content=dc-space-ceiling-numbers#numbers).

The table below is a scenario, not a forecast. It shows when demand would reach each ceiling if growth held at a constant rate, and growth may slow long before any of these dates. What the arithmetic does show is that under sustained exponential growth the size of the ceiling barely moves the date:

| Ceiling on data center power | Size | If growth holds at 15 % a year | At 30 % a year |
| --- | --- | --- | --- |
| A political cap | 1 TW | 2046 | 2037 |
| 1 % of Earth's land in solar | 18 TW | 2067 | 2048 |
| 10 % of Earth's land in solar | 180 TW | 2083 | 2057 |
| All sunlight reaching Earth | 173,000 TW | 2132 | 2083 |

A ceiling 9,600 times larger buys 35 more years at 30 percent growth. The land figures use about 12 W of average output per m² of solar farm, the median of recent US plants (SD10, SD11).

{% diagram "oc-ceiling" "Years until data center demand would reach each ceiling if growth held constant, starting from 60 GW in 2026." %}

The binding constraint on the ground is not sunlight. It is the rate at which grid connections, land, permits and cooling water can be found. Large data centers in Northern Virginia wait up to seven years for a grid connection, and London's queue runs 7 to 13 years (SD37). The steps between the grid and a rack are in the [data center power chain](https://cheatsheets.davidveksler.com/datacenter-power-chain.html?utm_source=concordia&utm_medium=referral&utm_campaign=cheatsheets_crosslink&utm_content=dc-space-ceiling-grid#chain), and the evidence on interconnection queues is in the [grid-interconnection ledger at Who Pays for AI](https://whopaysforai.org/resources/interconnection?utm_source=concordia&utm_medium=referral&utm_campaign=cheatsheets_crosslink&utm_content=dc-space-ceiling-queue). Heat is local before it is global: all human energy use adds about 0.03 W/m² averaged over the planet, but 0.4 to 0.7 W/m² over the United States and western Europe (SD12). If anything limits data center power on the ground, these local limits will bind long before any physical one. They are starting to bite: in a Gallup poll published in May 2026, 71 percent of Americans opposed building an AI data center in their area, and by June more than 100 moratoria had been proposed at local, county, state and national level (SD50). Whether that hardens into a cap is a policy question this page does not forecast; the calculator lets you set one and see what follows.

## What does a kW-year of compute cost on Earth and in orbit? {#calculator}

The calculator compares the levelized cost of one kilowatt of IT power for one year: the chips, the building or satellite around them, the power and the servicing, each spread over its life at a discount rate. Pick a preset, then change any input. Every default shows its source, and the link button saves the whole scenario in the address.

{% widget "orbit-compute" "The orbital compute calculator needs JavaScript. Its equations are in the method section below, and the three presets are summarised in the cost chart." %}

{% diagram "oc-cost-stack" "The three presets. Once launch is cheap, buying the chips is most of the bill on both sides." %}

## Why not just build more data centers on Earth? {#counter-case}

The case against orbit, at full strength:

- **Ground power is cheaper.** New solar and wind contracts in North America cost about 5 to 6 cents per kWh (SD36). Orbital panels collect more light, but every kilogram of panel has to be launched. The whole ground stack, from chip to cooling to grid, is mapped in the [AI data center infrastructure guide](https://cheatsheets.davidveksler.com/ai-datacenter-infrastructure.html?utm_source=concordia&utm_medium=referral&utm_campaign=cheatsheets_crosslink&utm_content=dc-space-counter-case#stack).
- **Radiators are heavy.** At chip-friendly temperatures a radiator weighs about 4 kg per kilowatt even at an aggressive 5 kg/m², 40 percent of the mass of today's solar arrays, and 12 kg at ISS areal density (CA5).
- **There are no radiation-hardened GPUs.** Commercial accelerators were never designed for cosmic rays. Shielding adds mass and spares add cost (CA3, CA4).
- **Refresh cycles force relaunch.** A ground operator swaps a rack in an afternoon. An orbital operator launches a new satellite.
- **Cadence, debris and servicing.** A million satellites at 60 per Starship flight is about 16,700 launches, against SpaceX's record of 165 orbital launches in 2025 (CA7). Nothing services satellites in orbit yet.
- **The atmosphere pays.** Satellites in low orbit burn up at the end of their lives, and the nitrogen oxides they make destroy ozone. Scaling a model of 2022 re-entries, the Sandalow roadmap puts the loss from a million 2.5-tonne satellites with five-year lives at roughly 2.5 to 3 percent of the ozone column a year (CA8). That is a model estimate; re-entry chemistry is barely measured.
- **Links cost money.** Optical downlinks need clear sky at the receiving station, so a working system needs several ground stations. Uploading training data and moving checkpoints takes far more bandwidth than returning results. This page's model prices none of it.

What answers each objection:

| Objection | What answers it | Status |
| --- | --- | --- |
| Ground power is cheaper | A terrestrial constraint: orbit only needs to be within about 2× | Open: depends on how fast siting runs out |
| Radiators are heavy | Space-made radiators, or hotter chips | Open: needs in-space manufacturing or new semiconductors |
| No rad-hard GPUs | Shielding, error tolerance, spares | Partly answered: a Google TPU survived 15 krad in a proton beam (SD20); no on-orbit data yet |
| Refresh cycles | Cheap relaunch, and chips in orbit that last as long as chips on the ground | Open: depends on radiator temperature and radiation |
| Cadence, debris, servicing | High orbits or Lagrange points; material made in space; resident technicians | Open: none of it exists |
| The atmosphere pays | High orbits or L5, where hardware need not re-enter | Open: re-entry chemistry is barely measured |
| Links cost money | Workloads that return little data; several ground stations | Open: not in this model |

Concordia's field is a worked answer to the servicing and refresh rows. Each platform carries 14 rail robots that ride the spine, the trusses and the radiator wings, isolate a punctured panel and patch it. Chips arrive as cartridges: each raft of ten platforms has a crew-tended depot and a tug that carries four cartridges a trip, and the raft swaps about 24 a day, the rate a 12.1-year chip life implies. Nothing is relaunched to refresh it.

{% shots "dc-rail-robot" "A 6 m rail robot stopped at an inspection point on a cluster truss, between the red supply and the yellow rail. Losing one radiator panel costs a cluster 2.5 percent of its cooling until a robot fixes it." "dc-tug" "Raft R01's cartridge tug, loaded and outbound to a cluster dock. One tug serves every cluster in the raft." "dc-depot" "The raft's service depot: a small pressurised shop with the cartridge store and a tug berth. Residents tend it; nobody lives on the platforms." %}

### Should space beam power down or send bits? {#power-or-bits}

Gerard O'Neill's 1970s space colonies paid for themselves by building solar power satellites that beamed energy to Earth. Beaming power needs a receiving antenna kilometres across and loses energy at both ends. Sending the results of a computation needs a laser terminal: NASA sent 622 megabits per second from lunar orbit in 2013, and its TBIRD cubesat reached 200 gigabits per second from low orbit in 2022, in short passes over a ground station. For workloads that return little data, shipping bits instead of watts removes the hardest part of space solar power. The link is still a real cost, with clear-sky ground stations and capacity for any data sent up, and this page's model leaves it out.

{% shots "dc-terminal" "Every platform carries two optical terminals, one at each end of its spine, that link it to the next platform in its raft." "dc-downlink" "The downlink D1 at the field's centre: sixteen 4 m telescopes on a relay bus, aimed at Earth, with the Sun behind. The field's 200 GW leave as bits through links like these; no beam of power goes down." %}

## Why does Concordia export compute? {#concordia}

Concordia is a fictional space city at the Earth-Moon L5 point, explorable in [the simulation](/explore/). Its economy rests on the argument above: compute is the anchor tenant that pays for the habitat, and the residents solve the servicing problem that uncrewed designs cannot.

{% callout "From the Concordia prospectus, 2045" story="1" %}
The compute field around the station draws 200 GW from 588 km² of locally made arrays and rejects its heat from 165 km² of radiators at 330 K. Earth sends the chips, about 5 kg per kW, and a small share of the specialised hardware. Concordia makes everything heavy: 98 percent of the arrays, radiators, structure and shielding, 91 percent of the field's whole mass, is lunar regolith, glass and metal delivered at about $3 per kilogram.

A kW-year from the field costs about $2,500 against about $3,700 on Earth, where siting levies add three cents to every kWh. Power in the field costs about a cent per kWh. Since efficiency gains slowed in the 2040s, chips earn until they wear out, after about 12 years at a 355 K junction; ground operators retire theirs a year sooner. Resident technicians fit spare boards and cut servicing to 40 percent of what an uncrewed field would need.
{% endcallout %}

{% callout "From the residents' authority annual report, 2045" story="1" %}
Terrestrial data center power was capped at 1 TW. Demand growing 30 percent a year reached the cap in 2037. Prices doubled to about $7,400 per kW-year, about $7.4 billion per GW-year, and the field's 200 GW earns about $1.5 trillion a year. A new kilowatt in the field pays back its build cost in about two years.
{% endcallout %}

Every number in these boxes reproduces with the calculator's **Concordia era** preset. Where Concordia's canon is silent, the preset uses proposals flagged in each input's source note: a regulatory cap of 1 TW, efficiency gains plateauing in the 2040s, $10-per-watt chips and automated ground construction at $11 per watt. How one platform of the field is laid out inside, from pods to radiator wings, is in [Inside a compute platform](/station/economy/#inside-a-compute-platform).

{% shot "sc-compute-cluster" "One of the field's 560 clusters from 400 m: thirteen 25 MW pods in a frame 50 by 80 m, each shielded by 838 t of lunar regolith. The coolant headers run 440 m out to the black radiator wall; the sunlit blanket lies on the other side." %}

### Why at L5 and not low Earth orbit? {#why-l5}

L5 trades latency for room and material. A round trip between Earth and L5 takes 2.56 seconds, against 0.24 s to geostationary orbit and a few milliseconds to low orbit (SD38, SD39). Training runs, rendering and simulation tolerate that delay; chat and search do not. In return L5 has no drag, almost no debris, nearly constant sunlight, and a short haul from the Moon, whose mass driver supplies the heavy material. The [economy page](/station/economy/) covers the rest of Concordia's business.

## Can I see Concordia's compute field? {#see-it}

Yes. The simulation draws the whole field: 140 platforms in 14 rafts, 60 to 115 km aft of the station. Every piece from a raft down to a single rail robot carries a label with its true distance; click one for a card with its size, its power or heat and what it is doing now, and the path its heat takes to space. Each link below opens the simulation at that view with the piece's card already open.

{% shot "dc-field" "The field from 100 km: rafts of ten platforms in staggered groups across the band, the station small in the corner. Together they draw 200 GW, eight to ten times the city's own use." %}

| From | View | What it shows |
| --- | --- | --- |
| 100 km | {% explore viewpoint="compute-field" label="The band" %} | 14 rafts, 200 GW, the station for scale |
| 11 km | {% explore viewpoint="compute-platform" label="One platform" %} | 4.2 km² blanket, compute spine, radiator wall edge-on |
| 400 m | {% explore viewpoint="compute-cluster" label="A cluster" %} | 13 pods, coolant headers, the radiator wall 440 m out |
| 115 m | {% explore viewpoint="compute-pods" label="Inside the pod frame" %} | 25 MW pods, supply and return pipes, the robot rail |
| 18 m | {% explore viewpoint="compute-rail-robot" label="A rail robot" %} | inspection and panel repair on the truss |
| 20 m | {% explore viewpoint="compute-optical-terminal" label="A laser terminal" %} | platform-to-platform optical link |
| 400 m | {% explore viewpoint="compute-downlink" label="The downlink" %} | sixteen telescopes aimed at Earth |
| 60 m | {% explore viewpoint="compute-cargo-tug" label="The cartridge tug" %} | chip cartridges on their way to a cluster |
| 180 m | {% explore viewpoint="compute-depot" label="The service depot" %} | the crew-tended shop that stores the cartridges |

In the simulation, `T` steps through the labelled pieces nearest you and the card's **Go there** flies to the one you pick.

## What else do people ask about data centers in space? {#faq}

### Is space cold enough to cool computers?

Not by itself. Vacuum carries no heat away, so a computer in orbit cools only by radiating infrared from a radiator. At 330 K a two-sided panel sheds about 1.2 kW per square metre, so a data center needs radiators about 28 percent of the area of its solar array, which delivers about 340 W per square metre.

### How big a radiator does a 1 MW data center in space need?

About 830 m² at 330 K and emissivity 0.9, radiating from both faces: about 4 tonnes at 5 kg/m², or about 12 tonnes at the areal density of ISS panels. A hotter radiator is smaller, but today's chips do not tolerate the heat.

### What launch cost would make space data centers economical?

It depends on the chips. In this page's cost model, at today's chip prices no launch price makes orbit cheaper than the ground. If ground capacity runs short and prices rise 50 percent, today's designs break even near $470 per kilogram and lighter satellite designs near $1,400.

### Why do critics say space data centers won't work?

Ground power is cheaper, radiators are heavy, commercial GPUs are not radiation-hardened, chips go obsolete in about five years and must be relaunched, and no rocket fleet can yet launch a million satellites. At 2026 prices those objections hold: this page's baseline model puts orbit at about 3.3 times the ground.

### Does radiation destroy GPUs in orbit?

Not quickly, as far as tests show. Google exposed a Trillium TPU to a proton beam with no hard failures up to 15 krad, twenty times the dose expected over five years behind shielding; its memory showed errors after 2 krad (SD20). Starcloud has not published radiation data from the H100 on Starcloud-1 (SD44).

### How would a space data center send its results back to Earth?

By laser. NASA's TBIRD reached 200 gigabits per second from low Earth orbit in 2022, and a lunar laser link sent 622 megabits per second in 2013. For training, rendering and simulation the results are small next to the energy used to make them. Work that moves large datasets needs far more capacity, and optical links need several ground stations to work around cloud.

### Is it better to beam solar power to Earth or put the computers in orbit?

Putting the computers in orbit avoids the kilometre-wide receiving antennas and the conversion losses of power beaming. It sends bits, which need a laser terminal and clear-sky ground stations. For work that returns little data, that makes the case for orbital computing stronger than the old case for space solar power.

### What would a space colony export?

Computation. It needs energy, heat rejection and a data link, all of which a colony has, and for work such as training and rendering its results weigh nothing and need little bandwidth. In Concordia's fictional economy a 200 GW compute field is the anchor tenant that pays for the habitat.

## Where do these numbers come from? {#method}

The calculator and this page run the same model, `site/js/widgets/orbit-compute-core.mjs`. A script, [orbit_compute.mjs](https://github.com/DavidVeksler/concordia/blob/main/scripts/analysis/orbit_compute.mjs), prints every number on the page and regenerates the three diagrams, and an automated test checks the model against hand-worked values on every push. It is an order-of-magnitude model, and the ratios it prints are scenario outputs, not measured costs. It leaves out heat pumps, eclipse storage (one reference design needs about 5 kg of batteries per kW, about a sixth of the Today preset's 31 kg, CA8), debris, insurance, radiation damage beyond the temperature model, communications cost and ground stations.

{% deeper "Model equations" %}
Capital recovery factor, the yearly payment that repays one dollar over n years at rate r:

{% eq %}
CRF(r, n) = r (1 + r)ⁿ / ((1 + r)ⁿ − 1)        CRF(10 %, 5) = 0.2638
{% endeq %}

Costs run as continuous flows, discounted at ρ = ln(1 + r), so capital is annualised as CRF_c(r, n) = ρ / (1 − (1 + r)⁻ⁿ): 0.1120 for 20 years at 10 percent.

Retirement, after Samir Varma (CA1). In one kW slot a swap costs K, hosting costs h a year whatever chip sits in it, and a chip of age t does e^(−at) of a new chip's work per watt, with a = ln(1 + efficiency gain). Over a cycle of length R the slot's cost per kW-year of new-chip work is

{% eq %}
c(R) = [K − S e^(−(a + ρ)R) + h (1 − e^(−ρR)) / ρ] / [(1 − e^(−(ρ + a + λ)R)) / (ρ + a + λ)]
{% endeq %}

where S is the resale value of a new chip, λ the rate at which failed boards stay dead, and spare boards add to h. Each side retires its chips at the R that minimises c, up to their wear-out life. With no discounting, resale or failures this reduces to Varma's rule, e^x − 1 − x = (ln 2 / D)(K / h) with x = R ln 2 / D and D the doubling time of work per watt; the test suite checks that the two agree.

Ground: K = chip cost; h = CRF_c(r, 20) × facility capex + 8,760 h × PUE × (price + siting surcharge); a used chip sells for the resale share × chip cost × e^(−at), and failed boards are replaced at that used price. Today preset: K = $35,000 and h = 1,970 + 526 = $2,496 a year per kW, with efficiency doubling every 3.0 years (SD45); the cost is lowest at 6.4 years, $17,321 per kW-year of new-chip work.

Orbit: K = chip cost × qualification multiplier + compute mass × launch price × location multiplier + a per-swap charge; h = CRF_c(r, L_infra) × (array, radiator and structure mass × blended cost per kg + power and thermal hardware) + servicing × capex, where blended = space share × space cost + (1 − space share) × launch price × location multiplier. Orbital chips have no resale. Without resident technicians failed boards stay dead until the next swap; with them, spares are launched and fitted.

Radiator: flux = 2 ε σ T⁴ per m² of two-sided panel; area per kW = 1,000 W / flux; mass = area × areal density. Array area per kW = 1,000 / (1,361 × efficiency × illumination fraction).

Wear-out follows Arrhenius: L = L₀ exp((Eₐ / k)(1/T_j − 1/T₀)) with Eₐ = 0.7 eV and L₀ = 10 years at T₀ = 358 K (85 °C); the junction runs 25 K above the radiator in orbit and at 353 K (80 °C) on the ground. Near 350 K that halves life every 10.5 K, which is where the rule of thumb of halving per 10 degrees comes from. The board failure rate, 5 percent a year at 85 °C (SD46), scales by the same factor, L₀ / L.

Location multiplier on the low-orbit launch price: exp(Δv / (450 s × 9.81 m/s²)), with Δv 4.2 km/s to geostationary orbit (2.59×) and 3.9 km/s to L5 (2.42×).

Ceiling: energy growth = (1 + demand growth) / (1 + efficiency gain) − 1; years to ceiling = ln(ceiling / 60 GW) / ln(1 + energy growth). The market price is the ground cost below the ceiling and the ground cost times (1 + scarcity premium) after it. Orbital cost rises with launch price, so the break-even launch price is found by bisection.

1 % of land in solar: 1.49 × 10¹⁴ m² of land × 1 % × 12 W/m² of average output = 18 TW. Sunlight intercepted: π × (6,371 km)² × 1,361 W/m² = 173,500 TW. Data center load in 2024: 415 TWh / 8,760 h = 47 GW.
{% enddeeper %}

Changelog: 14 November 2026, first version. 14 November 2026, revised: chip life restated as a retirement-schedule condition (a longer life helps both sides; a shorter life in orbit hurts orbit), link and bandwidth assumptions qualified, ratios and growth dates labelled as model outputs and scenarios, longer-range levers moved after the near-term conditions. 15 November 2026: chip retirement ages are computed on both sides from one efficiency clock instead of typed in, following Samir Varma's rule (CA1), with discounting, ground resale, annual servicing separate from a per-swap charge, and board failures as cash flows; costs are now per kW-year of new-chip work. The Today ratio moved from 2.87 to 3.25, the Cheap launch preset from 1.13 to 1.20 and the Concordia preset from 0.51 to 0.66, and cheaper chips no longer bring orbit to parity on their own. 18 November 2026: resale sensitivity stated (ground age 8.4 to 5.2 years, ratio unchanged), after a second note from Samir Varma. 20 November 2026: added SpaceX's AI1 design, Blue Origin's Project Sunrise filing, the Gallup poll and the count of proposed moratoria, the launch-cadence, satellite-mass and ozone findings of the ICEF roadmap led by David Sandalow (CA8), and battery mass for eclipse storage. Model and ratios unchanged.

{% sources %}
- SD1 to SD4. IEA, "Energy and AI", 2025, chapter "Energy demand from AI" (415 TWh and 1.5 % in 2024; 945 TWh by 2030; 12 % a year over five years; AI servers 30 % a year to 2030), accessed 14 November 2026: [iea.org](https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai).
- SD7. Kopp and Lean, "A new, lower value of total solar irradiance", Geophysical Research Letters 38, L01706, 2011 (1,360.8 W/m²): [espo.nasa.gov](https://espo.nasa.gov/node/30086).
- SD9. CIA World Factbook, "Area" (land 148.94 million km², total 510.07 million km²), MIT mirror: [start.csail.mit.edu](https://start.csail.mit.edu/mirror/cia.gov/library/publications/the-world-factbook/fields/2147.html).
- SD10, SD11. Bolinger and Bolinger, "Land Requirements for Utility-Scale PV", LBNL, 2022 (447 and 394 MWh per acre per year, 11 to 13 W/m²): [emp.lbl.gov](https://emp.lbl.gov/sites/default/files/emp-files/land_requirements_for_utility-scale_pv.pdf).
- SD12. Flanner, "Integrating anthropogenic heat flux with global climate models", Geophysical Research Letters 36, L02801, 2009: [NCAR library record](https://ckanprod.data-commons.k8s.ucar.edu/dataset/251dce25-af33-4e20-9325-e0b49d30e840).
- SD13. Spaceflight Now, Bandwagon-4 launch coverage with Starcloud-1, 1 to 2 November 2025: [spaceflightnow.com](https://spaceflightnow.com/2025/11/01/live-coverage-commercial-space-station-demo-data-center-precursor-to-launch-on-spacex-bandwagon-mission).
- SD14. DatacenterDynamics, "Lumen Orbit rebrands to Starcloud", 2025: [datacenterdynamics.com](https://datacenterdynamics.com/en/news/lumen-orbit-rebrands-to-starcloud-raises-another-10m-for-in-orbit-data-centers).
- SD15. FCC Space Bureau, Report No. SAT-01982, 13 March 2026 (Starcloud, SAT-LOA-20260202-00073, up to 88,000 satellites): [docs.fcc.gov](https://docs.fcc.gov/public/attachments/DOC-419509A1.txt).
- SD16. FCC, Public Notice DA 26-113, 4 February 2026 (SpaceX, SAT-LOA-20260108-00016, filed 30 January 2026, up to one million satellites): [docs.fcc.gov](https://docs.fcc.gov/public/attachments/DA-26-113A1.pdf).
- SD17. The Register, "SpaceX wants to fill Earth orbit with a million datacenter satellites", 5 February 2026: [theregister.com](https://www.theregister.com/2026/02/05/spacex_1m_satellite_datacenter/).
- SD18. Google Research, "Exploring a space-based, scalable AI infrastructure system design", 4 November 2025: [research.google](https://research.google/blog/exploring-a-space-based-scalable-ai-infrastructure-system-design/).
- SD19 to SD21. Agüera y Arcas and others, "Towards a future space-based, highly scalable AI infrastructure system design", arXiv:2511.19468, November 2025: [arxiv.org](https://arxiv.org/abs/2511.19468).
- SD22. IEEE Spectrum, "How Stupid Would It Be to Put Data Centers in Space?", 26 February 2026: [spectrum.ieee.org](https://spectrum.ieee.org/orbital-data-centers).
- SD23. Andrew McCalip, "Economics of Orbital vs Terrestrial Data Centers" (interactive model), accessed 14 November 2026: [andrewmccalip.com](https://andrewmccalip.com/space-datacenters).
- SD25. Harry W. Jones, "The Recent Large Reduction in Space Launch Cost", NASA Ames, 2018 ($62 million for 22,800 kg, $2,720 per kg): [ntrs.nasa.gov](https://ntrs.nasa.gov/citations/20200001093); Tim Fernholz, "Why the economics of orbital AI are so brutal", TechCrunch, 11 February 2026 (about $3,600 per kg): [techcrunch.com](https://techcrunch.com/2026/02/11/why-the-economics-of-orbital-ai-are-so-brutal).
- SD26. Cushman & Wakefield, "2026 Data Center Development Cost Guide" ($17.6 million per MW excluding chips): [cushmanwakefield.com](https://www.cushmanwakefield.com/en/united-states/insights/data-center-development-cost-guide).
- SD27. NVIDIA, "DGX H100/H200 User Guide" (130.45 kg, 10.2 kW max): [docs.nvidia.com](https://docs.nvidia.com/dgx/dgxh100-user-guide/introduction-to-dgxh100.html).
- SD28. NASA Glenn, "Lightweight Carbon-Carbon High-Temperature Space Radiator", NASA Tech Briefs, 2008: [techbriefs.com](https://www.techbriefs.com/component/content/article/3156-lew-18210-1).
- SD29, SD30. Boeing and NASA, "Active Thermal Control System (ATCS) Overview" (panel sizes, masses and heat rejection): [nasa.gov](https://www.nasa.gov/wp-content/uploads/2021/02/473486main_iss_atcs_overview.pdf).
- SD31, CA1. Samir Varma, "Musk's Space Data Centers Are a Bet That Moore's Law Stays Slow", 15 June 2026: [samirvarma.substack.com](https://samirvarma.substack.com/p/musks-space-data-centers-are-a-bet).
- SD32, SD33. CNBC, "Nvidia plans to invest up to $100 billion in OpenAI", 22 September 2025 ($50 to 60 billion per GW, about $35 billion of it Nvidia hardware): [cnbc.com](https://www.cnbc.com/2025/09/22/nvidia-openai-data-center.html).
- SD34. Redwire, "ROSA" roll-out solar array product table: [rdw.com](https://rdw.com/product-archive/power/rosa/).
- SD35. CNBC, "Elon Musk, defending the value of space travel, presents SpaceX's Starship as the 'holy grail'", 11 February 2022: [cnbc.com](https://www.cnbc.com/2022/02/11/elon-musk-spacexs-starship-is-solution-to-efficient-space-travel.html).
- SD36. pv magazine USA, LevelTen North American PPA price index for Q2 2026, 27 July 2026: [pv-magazine-usa.com](https://pv-magazine-usa.com/2026/07/27/solar-ppa-prices-dip-in-q2-while-wind-climbs-as-july-4-tax-credit-deadline-looms-reports-levelten/).
- SD37. Bloomberg Law, "Data Centers Face Seven-Year Wait for Dominion Power Hookups", 30 August 2024: [news.bloomberglaw.com](https://news.bloomberglaw.com/environment-and-energy/data-centers-face-seven-year-wait-for-power-hookups-in-virginia); PBC Today, "Powering the AI economy", 8 September 2026 (London, 7 to 13 years): [pbctoday.co.uk](https://www.pbctoday.co.uk/news/digital-construction-news/powering-ai-economy-how-can-london-meet-soaring-data-centre-demand/165476/).
- SD38. NASA NSSDCA, "Moon Fact Sheet" (384,400 km): [nssdc.gsfc.nasa.gov](https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html).
- SD39. ESA, "Geostationary orbit" (35,786 km): [esa.int](https://esa.int/ESA_Multimedia/Images/2020/03/Geostationary_orbit).
- SD40. EESemi, "Reliability Models for Failure Mechanisms" (Arrhenius and Black's equation): [eesemi.com](https://eesemi.com/relmodels.htm).
- SD41. NVIDIA, H100 PCIe GPU Product Brief PB-11133-001, 2022 (thermal qualification 87 °C), mirror: [openzeka.com](https://openzeka.com/wp-content/uploads/2023/12/PB-11133-001_v01.pdf).
- SD42. Wolfspeed, CAB525F12XM3 SiC module data sheet, 2024 (175 °C junction): [wolfspeed.com](https://assets.wolfspeed.com/uploads/2025/02/Wolfspeed_CAB525F12XM3_data_sheet.pdf).
- SD49. Daniel Zlatev, "SpaceX lists AI1 satellite cooling specs for Starmind data center in space", Notebookcheck, 11 July 2026: [notebookcheck.net](https://www.notebookcheck.net/SpaceX-details-AI1-satellite-specs-and-cooling-for-Starmind-data-center-in-space.1340218.0.html).
- SD50. Jeffrey M. Jones, "Americans Oppose AI Data Centers in Their Area", Gallup, 13 May 2026: [news.gallup.com](https://news.gallup.com/poll/709772/americans-oppose-data-centers-area.aspx); Bob Woods, "No one wants AI data centers on Earth. Do they make sense in space?", CNBC, 21 June 2026: [cnbc.com](https://www.cnbc.com/2026/06/21/do-space-based-ai-data-centers-make-economic-sense.html).
- SD51. FCC, Report No. SAT-01992, 17 April 2026 (Blue Origin, SAT-LOA-20260310-00118, filed 19 March 2026, up to 51,600 satellites): [docs.fcc.gov](https://docs.fcc.gov/public/attachments/DOC-420864A1.pdf).
- SD57. FCC, Starmind order and authorization, DA 26-1273, 25 November 2026: [FCC order (PDF copy)](https://eu-assets.contentstack.com/v3/assets/blt23eb5bbc4124baa6/bltf4cdf2af47159e12/6b071c5f5506bb38bca5b0ec/FCC_report_and_order_on_SpaceX_Starmind_AI_constellation_11-25-2026.pdf).
- SD58. Responses to the Starmind authorization: [American Astronomical Society, 25 November 2026](https://aas.org/press/spacex-data-center-fcc-approval) and [European Southern Observatory, 26 November 2026](https://www.eso.org/public/news/eso2614/).
- CA2. Angadh Nanjangud, "No way Starcloud's putting a data centre in space" and "Notes on Google's Space Data Centers", revised July 2026: [angadh.com](https://angadh.com/space-data-centers-1), [angadh.com](https://angadh.com/space-data-centers-2).
- CA3. Ryan Alimento, "Data Centers Won't Be In Space Anytime Soon", Breakthrough Institute, 17 February 2026: [thebreakthrough.org](https://thebreakthrough.org/issues/energy/data-centers-wont-be-in-space-anytime-soon).
- CA4. Douglas Natelson, "Data centers in space make no sense to me", nanoscale views, 8 February 2026: [nanoscale.blogspot.com](https://nanoscale.blogspot.com/2026/02/data-centers-in-space-make-no-sense-to.html).
- CA5. Andrew Cavalier, "Why Orbital Data Centers Are Harder Than Silicon Valley Thinks", IEEE Spectrum, 11 June 2026: [spectrum.ieee.org](https://spectrum.ieee.org/orbital-data-centers-heat).
- CA7. Harry Goldstein, "The Space-based Data Center Hype Machine Is Already in Orbit", IEEE Spectrum, 1 July 2026: [spectrum.ieee.org](https://spectrum.ieee.org/orbital-data-center-hype).
- CA8. David Sandalow and others, "Space-Based Data Centers Roadmap: The Case for Caution", ICEF Innovation Roadmap Project, working paper, November 2026: [icef.go.jp](https://icef.go.jp/wp-content/themes/icef_new/pdf/roadmap/2026/ICEF%20Space-Based%20Data%20Centers%20Roadmap%20Nov%202026.pdf).
- NASA, Lunar Laser Communications Demonstration (622 Mbps, 2013): [nasa.gov](https://www.nasa.gov/mission/lunar-laser-communications-demonstration-llcd/). MIT Lincoln Laboratory and NASA, TBIRD 200 Gbps results, 2023: [ntrs.nasa.gov](https://ntrs.nasa.gov/citations/20230007959).
- Concordia fact sheet, section 20 (the Concordia preset and the compute field).
{% endsources %}

The full verification ledger, with the corrected and unverified figures, is in the [repository](https://github.com/DavidVeksler/concordia/blob/main/docs/specs/space-data-centers-sources.md).
