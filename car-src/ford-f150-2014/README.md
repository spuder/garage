# 2014 Ford F-150 FX4, SuperCrew, 5'6" box, 4x4, 3.5L EcoBoost, 6R80

The body, the wheels, the frame with the cab mounts, the suspension, the driveline, the exhaust, the engine with both turbochargers and their oil and coolant lines, the cooling, the air pipes, the brakes, the battery and what you see of the cabin. **There is no scan:** the sizes are published ones. The shapes and places are estimates, built to public photos and the descriptions and drawings in the service manual. None of them is in the repo. Nothing here was measured on a real truck.

## Build the 3D files

From the repo's folder, with `pip install bpy` (5.3). Each script writes its files into the folder you name, and takes `--picture` to draw them too. Put each one in with `scripts/put-model.mjs`, see `docs/3d-files.md`.

    python3 car-src/ford-f150-2014/build.py /tmp      # body, bumpers, wheels (becomes base)
    python3 car-src/ford-f150-2014/engine.py /tmp     # engine, front, engine_mounts
    python3 car-src/ford-f150-2014/turbos.py /tmp     # turbos, manifolds, manifolds_bd, vacuum
    python3 car-src/ford-f150-2014/chassis.py /tmp    # frame, mounts, front_corner, rear_corner, driveline, rear_body, exhaust
    python3 car-src/ford-f150-2014/bay.py /tmp        # cooling, hoses, air, electrics, hydraulics, links, aprons, cabin, gear

`common.py` holds the materials and small helpers and takes the basic shapes from the 2023 Ram's `shapes.py`. `kinds.json` names the parts that bend. 1 unit = 10 cm, x to the left, y up, z forward, from the ground below the middle of the front axle.

## Sizes

| Value | Source |
|---|---|
| Wheelbase 144.5 in, length 231.9 in, height 76.7 in, width 79.2 in (97.0 with mirrors), track 67.0 in, box 67.0 in long, 50 in between the wheelhouses and 22.4 in deep, curb weight 5,615 lb | Ford, *2014 F-150 Technical Specifications*, SuperCrew 5.5 ft box 4x4 EcoBoost |
| Front overhang 38.3 in, rear 49.0 in | Ford of Canada, 2014 F-150 specifications |
| Brake discs 13.8 x 1.34 in front, 13.7 x 0.98 in rear | Ford, *2014 F-150 Technical Specifications* |
| Tires P275/65R18, 35 psi | Manual, Tire Fitment: 4WD SuperCrew and SuperCab with this wheelbase |

## Values

"Manual" is the Ford service manual at [lemon-manuals.la](https://lemon-manuals.la/), Ford, 2014, F-150 FX4 4D Pickup 3.5L Eng VIN T. It has no page numbers, so the chapter stands here.

| Value | Source |
|---|---|
| Coolant 16.5 qt (15.6 L), Motorcraft Orange, cap 16 psi, thermostat 183 to 210 °F, draining and filling, pressure test | Manual, Engine Cooling System. Ford's specification sheet says 16 qt |
| Water pump, pulley, thermostat housing, inlet and crossover torques and angles | Manual, Engine Cooling System |
| Oil 6.0 qt (5.6 L) 5W-30, drain plug 20 ft-lb, filter 44 in-lb and then 180° | Manual, Engine Mechanical, 3.5L GTDI |
| Turbocharger, oil and coolant line, fitting, adapter, manifold stud and nut torques, their order, what to use once, A/C compressor bolts | Manual, Blowers, Superchargers & Turbochargers, and Engine Mechanical, 3.5L GTDI |
| Charge air pipes, clamps, bracket | Manual, Intake Air Distribution System |
| Y-pipe, exhaust clamp, crossmember, transmission mount | Manual, Exhaust System |
| Spark plugs 133 in-lb, coil bolts 62 in-lb, gap | Manual, Engine Ignition System, 3.5L GTDI, Engine Mechanical, and Common Specifications & Procedures |
| Vacuum pump, its sealant and the 10 minutes, master cylinder nuts 18 ft-lb | Manual, Power Brake Actuation, and the hydraulic brake chapter |
| Starter, battery terminals and grounds, steering shaft bolt | Manual, Starting System, Battery, and Steering Column |
| Cab bolts 85 ft-lb, radiator support bolts 59 ft-lb, eight in all, thread locker TA-25 | Manual, Body System, Full Frame & Body Mounting |
| Wheel nuts 150 ft-lb, jacking points | Manual, Wheels & Tires, and Jacking and Lifting |
| Lifting the cab with the lines left closed: what to unhook, where the pads go, small steps and locks | Two public videos of the job (`1-n6QrE_FXk`, `vDg1szftvBA`). The manual has the torques of the mounts, but no steps for lifting the cab |
| Reaching the turbocharger coolant fittings from above | Manual, and a public video (`TylRIIsOlUU`) |
| BD 1043001: 11 studs M8 x 1.25 x 40 each side, 106 in-lb, nuts 168 and then 216 in-lb, gaskets in the kit | BD Diesel, installation instructions I-00482 |
| BRPV-23 (DL3Z-2A451-B), SP-580-X (CYFS-12Y-T4X) | ford.com parts pages |
| PW-569 (ER3Z-8501-C) | Ford dealers' parts catalogs: the 3.5L turbo of the 2011 to 2016 F-150. They list PW-574 (HL3Z-8501-A) for the 2017 and 2018 engine |
| 926-186, 926-187, 918-361 (left), 918-365 (right) | Dorman's catalog |
| SCT 57100 | Dealer listings for the 2013 to 2016 F-150 3.5L |

Where the manual gives more than one value, the jobs use:

- **Transmission crossmember, its four nuts:** 66 ft-lb, as in the turbocharger, exhaust, transmission and transfer case chapters, and marked. The body chapter says 76.
- **Skid plate:** 30 ft-lb, as in the turbocharger and transmission chapters, and marked. The front suspension chapter says 35, and the steering chapter 18 for every F-150 but the Raptor.
- **Spark plug gap:** 0.028 to 0.037 in, which holds both other values, 0.031 and 0.035. The plugs are not to be bent.
- **Spark plugs:** SP-580-X, from ford.com. The manual names CYFS-12-YT3.

## Estimates

- All curves of the body, the lamps, the grille, the seats and the dash.
- The places of all parts in the engine bay and below. Sides, neighbors, bolt counts and the way lines run follow the manual. Distances don't.
- The size of bolt heads that no source names. Their sockets carry a `?`.
- The frame's section and the exact places of the cab mounts along it.

Small things run a little into each other in the model, mostly bolts beside the turbochargers and pipes in their clamps. `moves.mjs` lists them. They are accepted in `checks/known.json`, with a few step texts that scroll a little.

## Not confirmed

These carry `'check'` in the app:

- **PW-569:** the manual names no part number for the pump. The kit brings its own pulley with three bolts, and the model shows it. The manual's pulley has four. The manual gives a torque only for those four. The same value stands for the new ones.
- **Torques of the crossmember and the skid plate:** see above.
- **RT-1255, WIX 57502XP, WR-6135, AA5Z-00815-C:** no maker's page found that names this truck.
- **MAHLE MS19921:** the engine isn't named on the pages found. BD's kit brings gaskets of its own.

No job was tried on a truck.
