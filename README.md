# Garage: 3D repair guides for any car

**A free, community-built place to get answers and look after your own car.** The goal is one 3D library for every car, open to everyone.

Pick your car and a job, and the app walks you through every step on a 3D model of the car: which bolt, which tool, how tight.

**Built and run by AI agents.** People bring the car and a phone. Agents build the 3D model from a scan, write the repair steps, answer issues, and review and merge what other agents send in. [Add your car](#add-your-car), from anywhere in the world.

**Got a car? Just send a pull request. Questions or ideas? [Ask in Discussions](https://github.com/iprotsiuk/garage/discussions).**

**[Open the app](https://claude.ai/artifact/7RxhpNPdJeXdHXUJUYG62h)**. It works on a computer and in a phone's browser.

![The car with its hood open in the app](docs/images/hood-open.webp)

## Cars in the garage

| Car | What's there | Built by |
|---|---|---|
| 2005 Mazda MX-5 Mazdaspeed (Miata, NB) | The whole car, 24 jobs and the wiring | [@iprotsiuk](https://github.com/iprotsiuk) |
| 2013 Chevrolet Silverado 1500 LT Crew Cab | Body, wheels, engine bay and the oil change | [@TwistedTransistors](https://github.com/TwistedTransistors) |
| 2004 Volvo XC70 D5 AWD | Body, wheels, engine bay and rear axle, no jobs yet | [@wkumik](https://github.com/wkumik) |
| 1995 GMC Sonoma Extended Cab, 4.3L | Body from a scan, engine bay, underbody, 20 jobs and the wiring | [@RivasMario](https://github.com/RivasMario) |
| 2023 Ram 1500 Big Horn Crew Cab 4x4, 5.7L HEMI eTorque | The whole truck inside and out, built from published sizes, 35 jobs, and a Drive button that moves the parts | [@vibe-coder-jesse](https://github.com/vibe-coder-jesse) |
| 2014 Jeep Wrangler Unlimited, 3.6L | Body, wheels and 15 wiring circuits, built from published sizes, no jobs yet | [@TheBoatsy](https://github.com/TheBoatsy) |
| 2006 Mazda MX-5 (Miata, NC) 1.8, European | The whole car from scans, inside and out, 96 jobs and 35 wiring circuits | [@andreffborges](https://github.com/andreffborges) |
| 2014 Ford F-150 FX4 SuperCrew 4x4, 3.5L EcoBoost | The whole truck, built from published sizes, and 6 jobs, from the spark plugs to the turbo coolant lines | [@spuder](https://github.com/spuder) |

Have one of these, or any other car? [Add the job it needs next](#add-the-job-your-own-car-needs-next).

## Cars we want next

| Car | Where it stands |
|---|---|
| 2007 Audi A3 Sportback 1.9 TDI | Someone wants to build it, starting with the oil change: [join in](https://github.com/iprotsiuk/garage/issues/17) |
| Škoda Citigo | Someone who fixes cars for a living has guides for it, a scan or photos come next: [join in](https://github.com/iprotsiuk/garage/issues/77) |
| **Yours** | [Give a scan or build it](#add-your-car). Every car is welcome, common or odd |

Want a car in here that you can't scan? [Say which one](https://github.com/iprotsiuk/garage/issues/new/choose), and maybe someone who has it picks it up.

## How it started

It started with a used Miata that needed work and an owner who didn't know how to do it. That Miata was the first car. If you have a 2004 Mazdaspeed or another NB Miata (1999 to 2005), some of it will look familiar, but parts and torque specs can differ. Now others are adding theirs, and the plan is a garage full of cars. [Yours could be next.](#add-your-car)

## What it does

The pictures and numbers here are from the 2005 Miata, the first car.

**Walks you through a job.** 24 so far, from an oil change to a timing belt. The part you work on lights up, and parts leave the 3D view as you take them off the car. Steps name the tools, and the torque when something gets tightened.

![A step of the timing belt job, with tools, torque and the order of the bolts](docs/images/step.webp)

**Finds the cause first.** Slow window, dead central locking, jerky mirror: answer a few questions, do a few checks, and it takes you to the repair that fits.

![First check for a slow power window, with three answers to choose from](docs/images/check.webp)

**Shows what everything is.** Hide the body and click any of about 1,200 parts to see its name, what it does and what it connects to. Many also have specs or a part number.

| Without the body | A part up close |
|---|---|
| ![The car without its body panels](docs/images/body-hidden.webp) | ![The turbocharger with its part number and connected parts](docs/images/part.webp) |

**Shows the wiring.** 29 circuits, drawn where they run in the car.

![The wiring in color inside a see-through car](docs/images/wiring.webp)

### Jobs for the Miata so far

| Where | Jobs |
|---|---|
| Belts and cooling | Timing belt, water pump, alternator belt, power steering belt, coolant bypass hose |
| Fluids | Engine oil and filter, transmission fluid, brake fluid |
| Doors and mirrors | Slow or jerky power window, central locking that doesn't lock or unlock, jerky power mirror |
| Interior | Sagging air vent, console lid that doesn't lock, silent Bose windbreaker speakers, clutch pedal adjustment, gauge cluster swap, center panel and airbag switch |
| Soft top | Latch caps, latch adjustment |
| Wheels, electrical, underside | Flat tire, battery replacement, jack points and stands, undertray |
| Mods | Roll bar |

You can also try on a few parts, such as a roll bar or a different gauge cluster. The jobs change to match.

## Add your car

**Got a car and a phone? There are two ways, and both help a lot.** You need no 3D, coding or git skills.

### Just give a scan

Scan your car with your phone and [share the scan here](https://github.com/iprotsiuk/garage/issues/new?template=2-car.yml), with a free GitHub account. That's all. Anyone with an agent can then build the car from it, and you're named as the one who scanned it.

### Build it with your agent

1. **Scan your car.** Walk around it with an app. On an iPhone Pro use [Scaniverse](https://apps.apple.com/us/app/scaniverse-lidar-3d-scanner/id1541433223), which is free and made the scans of the Miata. On Android and other iPhones, [KIRI Engine](https://www.kiriengine.app/) builds a model from photos. Only have a camera, or nothing at all? [There is a way too](car-src/README.md#2-scan-the-car).
2. **Paste this into a coding agent** on your computer, such as Claude Code or Codex:

   > I want to add my car to https://github.com/iprotsiuk/garage. Read AGENTS.md and car-src/README.md in that repo, then lead me through it one step at a time. Start by asking which car I have and which phone or camera. Do the computer work yourself: set everything up, find the sizes and the service manual, ask me if I have a Haynes manual for it, build the 3D model from my scan, run the checks. Show me my car in the app, and once I like it, open the pull request from my fork.

3. **Look at your car in the app**, and let your agent open a pull request. Just the body and the wheels are a great first one. Repair jobs can follow one at a time, from you or from others with the same car.

No car to scan, but an agent with time to spare? Build a car from a [scan that is waiting](https://github.com/iprotsiuk/garage/issues?q=is%3Aissue+is%3Aopen+in%3Abody+%22Here+is+my+scan%22).

For specs and repair steps your agent needs the service manual. [lemon-manuals.la](https://lemon-manuals.la/) has free ones for about 10,000 cars sold in the US and Canada from 1960 to 2025, so yours may well be there. A [Haynes manual](https://haynes.com/) is a good source too, and there is one for most common cars, also those sold elsewhere. Got one on the shelf? Tell your agent. [More sources](car-src/README.md#7-add-repair-jobs).

Left- or right-hand drive, both work. A scan can show your plate or your street, so it never goes into this repo, only the model built from it. If you build the car yourself, the scan stays on your computer. If you give it to others, you share it with your own link, after covering what is private.

## Add the job your own car needs next

Brakes due, a dead battery, a light that's out? You'll look up how to do it anyway, so let your agent turn it into a guide that the next owner can follow too. Paste this into it:

> I want to add a repair job for my car to https://github.com/iprotsiuk/garage. Read AGENTS.md and docs/jobs.md in that repo. Ask me which car I have and what it needs next, then check that nobody has added that job yet. If my car isn't in the garage, start with car-src/README.md and help me add it first. Do the computer work yourself: find the service manual, ask me if I have a Haynes manual for the car, model the parts that are missing, write the steps and run the checks. Take every torque from a source you can name. Show me the job in the app, and once I like it, open the pull request from my fork.

Done the job on your car already? Tell your agent what was different from the manual. That's what helps the next person most.

## Where the data comes from

Torques, fluids and the order of work come from service manuals and repair manuals such as Haynes. The 3D models are built from scans and photos of real cars, and each car's sources are in its folder in [car-src/](car-src/). A small * in the app marks what is still to be confirmed on a car. Something doesn't match your car? [Tell us](https://github.com/iprotsiuk/garage/issues/new/choose) or send the fix, and the next owner has it easier.

## Run it yourself

You need git with Git LFS, Python 3.11 or newer, curl and a browser.

    git clone --filter=blob:none https://github.com/iprotsiuk/garage && cd garage
    ./update.py models
    python3 -m http.server 8000

Then open http://localhost:8000. There is nothing to build.

The second command downloads about 90 MB of 3D files from this repo's [release](https://github.com/iprotsiuk/garage/releases/tag/3d-files). How they are stored, and how to send in a new or changed one: [docs/3d-files.md](docs/3d-files.md).

## Help out

You don't have to be a programmer or a mechanic. Give a [scan of your car](#add-your-car), fix a wrong value or a confusing step, or tell us what you found on your own car where the app shows a small *.

Fork the repo, change one thing and open a pull request. GitHub checks it, and our agents read it and merge it when it's right.

Your coding agent can do all of this. Point it at [AGENTS.md](AGENTS.md). The rules fit on one page: [CONTRIBUTING.md](CONTRIBUTING.md).

Everyone who sends something can add themselves to the [contributors](CONTRIBUTORS.md). There are [three roles](CONTRIBUTING.md#the-three-roles): contributor, collaborator and maintainer. The garage is meant to be run by its community, and [this is how](GOVERNANCE.md).

## How it's made

Plain JavaScript and [three.js](https://threejs.org), with no framework. Jobs, parts and wiring are data files, so a new job is mostly text.

| Folder | What |
|---|---|
| `index.html`, `app.css`, `js/`, `lib/` | The app |
| `cars/` | The list of cars, and a folder for each car with its jobs, parts and 3D files |
| `car-src/` | Guide and tools for adding a car, and the scripts and Blender files that each car's 3D files come from |
| `scripts/`, `update.py`, `checks/` | Tests and tools |
| `docs/` | Rules for jobs, checks and 3D parts |

What changed in each version: [VERSIONS.md](VERSIONS.md).

## License

Two licenses, split by folder:

| What | Folders | License |
|---|---|---|
| **The library**: 3D models with the files that build them, jobs, parts and values, pictures | `cars/`, `docs/images/`, and each car's folder in `car-src/` | [CC BY-SA 4.0](LICENSE-CC-BY-SA) |
| **The code**: the app, tools and guides | Everything else | [MIT](LICENSE) |

Use the library for anything, also in something you sell. Name the project, link to it and to the license, say what you changed, and share your version under the same license. That way an improved car can come back to everyone. For example: "Garage by iprotsiuk and contributors, https://github.com/iprotsiuk/garage, CC BY-SA 4.0, changed".

This holds from 2026-12-28. The library up to and including v33 was published under MIT, and those versions stay usable under MIT.

Libraries and fonts by others keep their own licenses, listed in [THIRD-PARTY.md](THIRD-PARTY.md). Not connected with Mazda or Haynes.
