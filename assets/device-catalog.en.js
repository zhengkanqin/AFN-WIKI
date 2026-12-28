window.AFN_DEVICE_CATALOG = {
  "read": [
    {
      "name": "Packager",
      "group": "Create",
      "description": "Last parcel address, contents and local sequence",
      "example": "{\"package_address\":\"123\",\"package_contents\":[{\"item\":\"minecraft:iron_ingot\",\"count\":16}],\"package_sequence\":42}",
      "sections": [
        {
          "heading": "Readings",
          "paragraphs": [
            "A package reaching the output or a successful unpack increments the sequence. Simulating a move or collecting the package does not.",
            "Address alone returns its text. Contents report the ID and count in each occupied slot. Multiple fields use the keys below.",
            "With Activate on change, two identical packages in one tick produce two pulses, even when only the address is selected."
          ],
          "code": "{\"package_address\":\"123\",\"package_contents\":[{\"item\":\"minecraft:iron_ingot\",\"count\":16}],\"package_sequence\":42}"
        }
      ],
      "anchor": "packager-read"
    },
    {
      "name": "Nixie Tube",
      "group": "Create",
      "description": "Currently displayed text",
      "example": "15",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Displayed text: exactly the text currently shown, rather than a measured redstone input."
          ]
        },
        {
          "heading": "Example",
          "code": "15"
        }
      ]
    },
    {
      "name": "Smart Observer",
      "group": "Create",
      "description": "Count or list of matching items or fluids",
      "example": "64",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Select the available native reading: observed item/fluid count or list, or a package delivery address. An address is text rather than a quantity."
          ]
        },
        {
          "heading": "Example",
          "code": "64"
        }
      ]
    },
    {
      "name": "Threshold Switch",
      "group": "Create",
      "description": "Container fill ratio",
      "example": "63%",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Fill ratio: used capacity divided by observed container capacity. Percentage/bar outputs describe this ratio rather than an absolute item count."
          ]
        },
        {
          "heading": "Example",
          "code": "63%"
        }
      ]
    },
    {
      "name": "Speedometer",
      "group": "Create",
      "description": "Rotation speed (RPM)",
      "example": "32 RPM",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Rotation speed: native rotational speed in RPM."
          ]
        },
        {
          "heading": "Example",
          "code": "32 RPM"
        }
      ]
    },
    {
      "name": "Stressometer",
      "group": "Create",
      "description": "Read the Stressometer bar, percentage, current stress, total stress and remaining stress. Multiple options can be selected together in the dropdown.",
      "example": "128 SU",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Progress Bar: visual proportion of stress used; Percentage: the same load ratio with a % suffix.",
            "Stress: current network stress consumption in SU. Total Stress: available network stress capacity in SU. Remaining Stress: capacity minus consumption in SU.",
            "Select a numeric or percentage reading for calculations. A progress bar is display text, not a number."
          ]
        },
        {
          "heading": "Example",
          "code": "128 SU"
        }
      ]
    },
    {
      "name": "Cuckoo Clock",
      "group": "Create",
      "description": "Current time or timer",
      "example": "08:30",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Time/timer: the original clock’s formatted time output, rather than a fixed JSON object."
          ]
        },
        {
          "heading": "Example",
          "code": "08:30"
        }
      ]
    },
    {
      "name": "Belt, Depot or Weighted Ejector",
      "group": "Create",
      "description": "Current item name",
      "example": "Iron Ingot",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Item name: displayed name of the currently presented item stack, not an inventory-wide stock list."
          ]
        },
        {
          "heading": "Example",
          "code": "Iron Ingot"
        }
      ]
    },
    {
      "name": "Andesite / Brass Tunnel",
      "group": "Create",
      "description": "Cumulative item count or throughput",
      "example": "128",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Item count: cumulative observed quantity; throughput: observed quantity per native time window. Select the appropriate native display mode."
          ]
        },
        {
          "heading": "Example",
          "code": "128"
        }
      ]
    },
    {
      "name": "Train Station",
      "group": "Create",
      "description": "Station summary or train operating status",
      "example": "Platform 2 · Express",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Station/train summary: the original source’s station or train-operation text. It is not a fixed JSON schema."
          ]
        },
        {
          "heading": "Example",
          "code": "Platform 2 · Express"
        }
      ]
    },
    {
      "name": "Track Observer",
      "group": "Create",
      "description": "Name of the detected train",
      "example": "Express 01",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Train name: name of the train currently detected by the observer."
          ]
        },
        {
          "heading": "Example",
          "code": "Express 01"
        }
      ]
    },
    {
      "name": "Smart Observer",
      "group": "Create",
      "description": "Package delivery address",
      "example": "factory.chest",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Select the available native reading: observed item/fluid count or list, or a package delivery address. An address is text rather than a quantity."
          ]
        },
        {
          "heading": "Example",
          "code": "factory.chest"
        }
      ]
    },
    {
      "name": "Fluid Tank in a boiler structure",
      "group": "Create",
      "description": "Boiler status",
      "example": "3/5",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Boiler status: native boiler capacity/operation summary, such as current and maximum levels. It is not stored FE energy."
          ]
        },
        {
          "heading": "Example",
          "code": "3/5"
        }
      ]
    },
    {
      "name": "Elevator Pulley",
      "group": "Create",
      "description": "Current elevator floor",
      "example": "2",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Current floor: the native elevator’s present floor indicator; this is a floor identifier rather than world Y height."
          ]
        },
        {
          "heading": "Example",
          "code": "2"
        }
      ]
    },
    {
      "name": "Factory Gauge",
      "group": "Create",
      "description": "A block can hold four gauges. Link a specific quadrant. A mailbox cannot be attached to the gauge itself.",
      "example": "{\"stock\":12,\"promised\":4,\"missing\":16}",
      "sections": [
        {
          "heading": "Choose a quadrant",
          "paragraphs": [
            "Mount both devices on the same plane, facing the same way and less than 16 blocks apart. Set the gauge item. Right-click the desired quadrant, choose Add new connection, then right-click the mailbox. Click the name at the top of the mailbox to select a position and quadrant or switch back to Attached block.",
            "Each mailbox can link to 64 quadrants and operates on one at a time.",
            "Enable Auto Read on a standard mailbox. One field returns its value, several return JSON. The mailbox uses the latest gauge reading without rescanning the network."
          ]
        },
        {
          "heading": "How many are missing?",
          "paragraphs": [
            "For a target of 32 items, 12 in stock and 4 on the way, select stock, promised and missing. The shortage is 16."
          ],
          "code": "{\"stock\":12,\"promised\":4,\"missing\":16}"
        },
        {
          "heading": "Reading fields",
          "paragraphs": [
            "name gives the localized item name and item gives its ID. count and unit store the target setting. target_items converts it to items. stock is on hand, promised is in transit and missing is the remaining shortage after both.",
            "satisfied checks stock alone. promised_satisfied also counts deliveries in transit. paused reports the combined pause state. waiting indicates a network wait and unloaded counts unloaded links.",
            "address, output and interval give the address, expected yield and promise expiry. input_slots lists sources in the same order as the quantities in inputs. crafting and restocker report crafting and restocking modes.",
            "Transfers stop when the link breaks. After reconnecting, select the gauge again. For a locked network, the owner must install their authorization board and configure the mailbox."
          ]
        }
      ],
      "anchor": "factory-gauge-read"
    },
    {
      "name": "Seat",
      "group": "Create",
      "description": "Passenger name",
      "example": "Steve",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Passenger name: the display name of the seat’s current passenger."
          ]
        },
        {
          "heading": "Example",
          "code": "Steve"
        }
      ]
    },
    {
      "name": "Stock Ticker",
      "group": "Create",
      "description": "Logistics network name",
      "example": "main",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Returns the configured name. “Unnamed Network” is a placeholder. Networks with the same name remain separate."
          ]
        },
        {
          "heading": "Example",
          "code": "main"
        }
      ]
    },
    {
      "name": "Stock Link",
      "group": "Create",
      "description": "Logistics network name",
      "example": "main",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Returns the configured name. “Unnamed Network” is a placeholder. Networks with the same name remain separate."
          ]
        },
        {
          "heading": "Example",
          "code": "main"
        }
      ]
    },
    {
      "name": "Mailbox",
      "group": "AFN",
      "description": "Current channel value",
      "example": "{\"fuel\":64}",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Reads the value after the source mailbox applies its output syntax. Excludes drafts, frequencies and signal strength.",
            "The source need not be active; no content returns empty. JSON remains one source and is not split into selectable fields. Extract individual fields with output syntax.",
            "In this example, fuel is a sender-defined field and 64 is its value, not a built-in Mailbox reading."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"fuel\":64}"
        }
      ]
    },
    {
      "name": "Directional Receiver",
      "group": "AFN",
      "description": "Current channel value",
      "example": "{\"fuel\":64}",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Reads the value after the source mailbox applies its output syntax. Excludes drafts, frequencies and signal strength.",
            "The source need not be active; no content returns empty. JSON remains one source and is not split into selectable fields. Extract individual fields with output syntax.",
            "In this example, fuel is a sender-defined field and 64 is its value, not a built-in Mailbox reading."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"fuel\":64}"
        }
      ]
    },
    {
      "name": "Modulated Receiver",
      "group": "AFN",
      "description": "Current channel value",
      "example": "{\"fuel\":64}",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Reads the value after the source mailbox applies its output syntax. Excludes drafts, frequencies and signal strength.",
            "The source need not be active; no content returns empty. JSON remains one source and is not split into selectable fields. Extract individual fields with output syntax.",
            "In this example, fuel is a sender-defined field and 64 is its value, not a built-in Mailbox reading."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"fuel\":64}"
        }
      ]
    },
    {
      "name": "Altitude Sensor",
      "group": "Aeronautics",
      "description": "World altitude or air pressure",
      "example": "63.4 m",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Altitude: native measured world height. Air pressure: the native pressure reading. The selected mode determines the returned unit."
          ]
        },
        {
          "heading": "Example",
          "code": "63.4 m"
        }
      ]
    },
    {
      "name": "Speed Sensor",
      "group": "Aeronautics",
      "description": "Relative speed and direction",
      "example": "12.0 m/s",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Speed/direction: native measured motion in the sensor’s selected frame; preserve the displayed speed unit when showing it."
          ]
        },
        {
          "heading": "Example",
          "code": "12.0 m/s"
        }
      ]
    },
    {
      "name": "Attitude Sensor",
      "group": "Aeronautics",
      "description": "Pitch and roll",
      "example": "4.2°",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Pitch/roll: native orientation components in degrees. Each selected axis is its own angle."
          ]
        },
        {
          "heading": "Example",
          "code": "4.2°"
        }
      ]
    },
    {
      "name": "Optical Sensor",
      "group": "Aeronautics",
      "description": "Detected block or distance to the target",
      "example": "Stone - 4 blocks",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Detected block: reported target block information. Distance: separation from sensor to target, in blocks."
          ]
        },
        {
          "heading": "Example",
          "code": "Stone - 4 blocks"
        }
      ]
    },
    {
      "name": "Laser Sensor",
      "group": "Aeronautics",
      "description": "Hit distance",
      "example": "7.5 blocks",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Hit distance: measured separation to the native laser hit, in blocks."
          ]
        },
        {
          "heading": "Example",
          "code": "7.5 blocks"
        }
      ]
    },
    {
      "name": "Portable Engine",
      "group": "Aeronautics",
      "description": "Remaining or total burn time",
      "example": "12.0 s",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Remaining burn time: native fuel time left. Total burn time: full duration for its current fuel. The reading keeps the native time unit."
          ]
        },
        {
          "heading": "Example",
          "code": "12.0 s"
        }
      ]
    },
    {
      "name": "Docking Connector",
      "group": "Aeronautics",
      "description": "Docking partner",
      "example": "Airship Alpha",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Docking partner: the native connected partner’s name/identifier rather than its coordinates."
          ]
        },
        {
          "heading": "Example",
          "code": "Airship Alpha"
        }
      ]
    },
    {
      "name": "Nameplate (all colours)",
      "group": "Aeronautics",
      "description": "Nameplate text",
      "example": "Airship Alpha",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Returns the text on the plate for every nameplate color."
          ]
        },
        {
          "heading": "Example",
          "code": "Airship Alpha"
        }
      ]
    },
    {
      "name": "Navigation Table",
      "group": "Aeronautics",
      "description": "Current coordinates, target coordinates, distance and estimated arrival time",
      "example": "128.5,64.5,-32.5",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Current coordinates follow the center of the table in world space, including movement and rotation on Sable structures.",
            "Target coordinates give the destination in the same x,y,z format and are empty when no target is set.",
            "Distance is measured in blocks. The native table estimates arrival time from how quickly the remaining distance decreases. It returns N/A when stationary or moving away."
          ]
        },
        {
          "heading": "Example",
          "code": "128.5,64.5,-32.5"
        }
      ]
    },
    {
      "name": "Wireless Redstone Typewriter",
      "group": "Aeronautics",
      "description": "Entered text",
      "example": "Head to the dock",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Entered text: the original typed content carried as channel information."
          ]
        },
        {
          "heading": "Example",
          "code": "Head to the dock"
        }
      ]
    },
    {
      "name": "Worm Gear / Worm Drive Rod",
      "group": "Aeronautics",
      "description": "Item throughput",
      "example": "16/min",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Item throughput: native transfer-rate text including its time unit, such as items per minute."
          ]
        },
        {
          "heading": "Example",
          "code": "16/min"
        }
      ]
    },
    {
      "name": "Hot Air Burner / Steam Vent",
      "group": "Aeronautics",
      "description": "Balloon fill volume or total lift",
      "example": "████▒▒ (gas volume) / 120 N (total lift)",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Balloon fill volume: native gas-volume/fill reading. Total lift: native combined-lift reading. Progress bars are visual text rather than numeric quantities."
          ]
        },
        {
          "heading": "Example",
          "code": "████▒▒ (gas volume) / 120 N (total lift)"
        }
      ]
    },
    {
      "name": "Navigation Terminal",
      "group": "Flight Control",
      "description": "Read the current navigation target index, world coordinates, leg progress and complete waypoint array. One selection keeps its original value; multiple selections form JSON.",
      "example": "{\"Navigation_waypoint_number\":2,\"Navigation_target_coordinates\":\"128,64,-32\",\"Navigation_leg_progress\":62.5}",
      "mod": "Create: Flight Control 0.8.3+",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Navigation waypoint number: the current target’s one-based index in the active route. Target-related readings are empty when no valid target exists.",
            "Navigation target coordinates: the current target’s world position as x,y,z text.",
            "Navigation leg progress: current segment completion from 0 to 100, without a % suffix. Follow, continuous-orbit and other modes without defined segment progress return empty.",
            "All navigation waypoints: positions in route order as [[x,y,z],...], using the active resolved route when available. This is not the current target or an ID list. An overlong route returns {\"error\":\"content_limit\"}, not coordinates.",
            "Select only All navigation waypoints to send the coordinate array directly to a Bridge map or AFN Radar. Multiple selections add localized outer keys; extract the route field first and use the keys shown in the preview."
          ],
          "code": "[[128,64,-32],[160,70,-20]]"
        },
        {
          "heading": "Example",
          "code": "{\"Navigation_waypoint_number\":2,\"Navigation_target_coordinates\":\"128,64,-32\",\"Navigation_leg_progress\":62.5}"
        }
      ]
    },
    {
      "name": "Cannon Mount - Yaw",
      "group": "Create Big Cannons",
      "description": "Read the ordinary Cannon Mount actual decimal yaw, normalized to 0–360 degrees.",
      "example": "120.5",
      "mod": "Create Big Cannons",
      "sections": [
        {
          "heading": "Reading details",
          "paragraphs": [
            "Cannon Mount yaw is the current local heading: 0 degrees south, 90 west, 180 north and 270 east. It follows the actual barrel angle.",
            "Directions use the mount structure coordinate frame. On moving Sable structures they are not universal world headings. The Fixed Cannon Mount ±45-degree setting is a separate reading."
          ]
        },
        {
          "heading": "Example",
          "code": "120.5"
        }
      ]
    },
    {
      "name": "Cannon Mount - Pitch",
      "group": "Create Big Cannons",
      "description": "Read the ordinary Cannon Mount actual decimal elevation; positive raises the barrel and negative lowers it.",
      "example": "30",
      "mod": "Create Big Cannons",
      "sections": [
        {
          "heading": "Reading details",
          "paragraphs": [
            "Cannon Mount pitch is the current local elevation. Its native range depends on cannon type, upside-down mounting and data packs.",
            "On moving structures this is relative to the mount structure, not the final barrel orientation in world space."
          ]
        },
        {
          "heading": "Example",
          "code": "30"
        }
      ]
    },
    {
      "name": "Cannon Mount - Assembly State",
      "group": "Create Big Cannons",
      "description": "Read whether the ordinary Cannon Mount has an assembled cannon.",
      "example": "true",
      "mod": "Create Big Cannons",
      "sections": [
        {
          "heading": "Reading details",
          "paragraphs": [
            "Cannon Mount assembled is true when a cannon is assembled and false otherwise.",
            "Assembly does not guarantee ammunition, completed cooldown or readiness to fire; the cannon still checks those conditions."
          ]
        },
        {
          "heading": "Example",
          "code": "true"
        }
      ]
    },
    {
      "name": "Fixed Cannon Mount - Yaw",
      "group": "Create Big Cannons",
      "description": "Read \"Cannon Yaw\": the mount yaw setting, from -45 to 45 degrees, rather than a world heading. It can be selected together with pitch; multiple selections output JSON.",
      "example": "20",
      "mod": "Create Big Cannons",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Cannon Yaw: the fixed mount’s own yaw setting in degrees, −45–45. This is a configured mount-relative angle, not a world heading or an effective ballistic solution."
          ]
        },
        {
          "heading": "Example",
          "code": "20"
        }
      ]
    },
    {
      "name": "Fixed Cannon Mount - Pitch",
      "group": "Create Big Cannons",
      "description": "Read \"Cannon Pitch\": the mount pitch setting, from -45 to 45 degrees, rather than the contraption actual attitude relative to the world. It can be selected together with yaw; multiple selections output JSON.",
      "example": "-10",
      "mod": "Create Big Cannons",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Cannon Pitch: the fixed mount’s own pitch setting in degrees, −45–45. This does not describe the whole moving structure’s world attitude."
          ]
        },
        {
          "heading": "Example",
          "code": "-10"
        }
      ]
    },
    {
      "name": "Kinetic Battery",
      "group": "Create: Connected",
      "description": "Charge, percentage or progress bar",
      "example": "64%",
      "mod": "Create: Connected",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Charge: the native battery charge reading. Percentage and Progress Bar express its fill ratio; the bar is visual text and should not be used as a numeric value."
          ]
        },
        {
          "heading": "Example",
          "code": "64%"
        }
      ]
    },
    {
      "name": "Accumulator",
      "group": "Create Crafts & Additions",
      "description": "Attach to any block of the accumulator structure to read total stored energy, capacity, remaining capacity, percentage or a progress bar. The first three are exact integer FE values without units or K/M abbreviations.",
      "example": "500000",
      "mod": "Create Crafts & Additions",
      "sections": [
        {
          "heading": "Single reading",
          "paragraphs": [
            "Select stored energy, total capacity, remaining energy, percentage or progress bar in the Automatic Read dropdown. With only stored energy selected, the example means 500000 FE. Percentages retain %, while progress bars use compact text.",
            "A single reading remains text. For calculations, select the first component and convert it to a number: ${add(number($[0]),1)} produces 500001."
          ],
          "code": "500000"
        },
        {
          "heading": "Combined readings",
          "paragraphs": [
            "Multiple selections produce JSON and preserve numerical values as numbers. Keys follow the selected field labels, with spaces and punctuation replaced by underscores; ${add($.Total_Capacity,1)} calculates directly with the capacity field."
          ],
          "code": "{\"Energy_Stored_in\":500000,\"Total_Capacity\":2000000,\"Remaining\":1500000}"
        },
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Stored Energy: energy currently stored in the entire multiblock, as an integer FE value.",
            "Total Capacity: maximum energy storage in FE. Remaining: unused capacity, equal to capacity minus stored energy; it is not remaining stored energy.",
            "Percentage: stored energy divided by capacity, including a % suffix. Progress Bar: the same proportion represented by compact bar text rather than a numeric quantity."
          ]
        }
      ]
    },
    {
      "name": "Diesel Engine",
      "group": "Diesel Generators",
      "description": "Actual speed (RPM), direction (0 clockwise / 1 counterclockwise), power-production state, stress capacity (SU), fuel amount/tank capacity (mB), fluid name and ID. Numerical readings have no units; empty-fluid names and IDs are empty.",
      "example": "128",
      "mod": "Create Diesel Generators",
      "sections": [
        {
          "heading": "Combined readings",
          "paragraphs": [
            "Select the fields you need in the dropdown. A single reading remains text; use ${number($[0])} for calculations. Multiple selections form JSON, accessible by field name such as ${$.Fluid_Amount}.",
            "Running indicates whether the engine produces power. When driven by another source, actual RPM can be nonzero while Running is false. Only selected fields are sampled."
          ],
          "code": "{\"Speed\":128,\"Direction\":0,\"Running\":true,\"Stress_Capacity\":4096,\"Fluid_Amount\":1000}"
        },
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Speed: actual shaft speed in RPM, which may be nonzero when another machine drives the network.",
            "Direction: 0 clockwise or 1 counterclockwise, using the engine’s native setting. Running: whether this engine is currently producing power.",
            "Stress Capacity: supplied stress capacity in SU.",
            "Fluid Amount: currently stored fluid, in mB. Tank Capacity: maximum fluid storage in mB; 1000 mB equals one bucket.",
            "Fluid Name: localized name of the stored fluid. Fluid ID: registry ID of that fluid. Name/ID are empty for an empty tank."
          ]
        }
      ]
    },
    {
      "name": "Modular Diesel Engine",
      "group": "Diesel Generators",
      "description": "Read actual speed, direction, production state, stress capacity and fuel information for the group. Attach a mailbox to any member; readings resolve to the controller without force-loading it.",
      "example": "{\"Speed\":128,\"Running\":true,\"Fluid_Amount\":1000}",
      "mod": "Create Diesel Generators",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Speed: actual shaft speed in RPM, which may be nonzero when another machine drives the network.",
            "Direction: 0 clockwise or 1 counterclockwise, using the engine’s native setting. Running: whether this engine is currently producing power.",
            "Stress Capacity: supplied stress capacity in SU.",
            "Fluid Amount: currently stored fluid, in mB. Tank Capacity: maximum fluid storage in mB; 1000 mB equals one bucket.",
            "Fluid Name: localized name of the stored fluid. Fluid ID: registry ID of that fluid. Name/ID are empty for an empty tank."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"Speed\":128,\"Running\":true,\"Fluid_Amount\":1000}"
        }
      ]
    },
    {
      "name": "Huge Diesel Engine",
      "group": "Diesel Generators",
      "description": "Read this engine’s direction, production state and fuel information. Actual RPM and stress capacity come from its shared Powered Engine Shaft, so engines on the same shaft may report identical speed and capacity. Fuel amount and capacity are mB.",
      "example": "{\"Speed\":128,\"Running\":true,\"Direction\":0,\"Fluid_Amount\":1000}",
      "mod": "Create Diesel Generators",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Speed: actual shaft speed in RPM, which may be nonzero when another machine drives the network.",
            "Direction: 0 clockwise or 1 counterclockwise, using the engine’s native setting. Running: whether this engine is currently producing power.",
            "Stress Capacity: supplied stress capacity in SU.",
            "Fluid Amount: currently stored fluid, in mB. Tank Capacity: maximum fluid storage in mB; 1000 mB equals one bucket.",
            "Fluid Name: localized name of the stored fluid. Fluid ID: registry ID of that fluid. Name/ID are empty for an empty tank."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"Speed\":128,\"Running\":true,\"Direction\":0,\"Fluid_Amount\":1000}"
        }
      ]
    },
    {
      "name": "Powered Engine Shaft",
      "group": "Diesel Generators",
      "description": "Read actual speed (RPM), running state and stress capacity (SU). Read fuel information from the connected Huge Diesel Engine instead.",
      "example": "{\"Speed\":128,\"Running\":true,\"Stress_Capacity\":4096}",
      "mod": "Create Diesel Generators",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Speed: actual shaft speed in RPM, which may be nonzero when another machine drives the network.",
            "Running: whether the shaft is generating rotational power. Stress Capacity: the shared shaft’s native supplied capacity in SU. Read fuel from the Huge Diesel Engine, not from this shaft."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"Speed\":128,\"Running\":true,\"Stress_Capacity\":4096}"
        }
      ]
    },
    {
      "name": "Chemical Turret (placed chemical sprayer)",
      "group": "Diesel Generators",
      "description": "Read current/target yaw and pitch in degrees, actual spraying state, fluid amount/tank capacity in mB, fluid name and ID. Spraying reflects actual emission, not merely a request to spray.",
      "example": "{\"Current_Yaw\":90,\"Current_Pitch\":-20,\"Spraying\":true,\"Fluid_Amount\":500}",
      "mod": "Create Diesel Generators",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Current Yaw/Current Pitch: actual current horizontal/vertical angles in degrees. Target Yaw/Target Pitch: requested angles before the mechanism finishes turning.",
            "Spraying: actual emission state, not merely a saved spray request.",
            "Fluid Amount: currently stored fluid, in mB. Tank Capacity: maximum fluid storage in mB; 1000 mB equals one bucket.",
            "Fluid Name: localized name of the stored fluid. Fluid ID: registry ID of that fluid. Name/ID are empty for an empty tank."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"Current_Yaw\":90,\"Current_Pitch\":-20,\"Spraying\":true,\"Fluid_Amount\":500}"
        }
      ]
    },
    {
      "name": "Burner",
      "group": "Diesel Generators",
      "description": "Read burn rate (valve opening 0–1), heat, output strength (0–15), fuel amount/tank capacity in mB, fluid name and ID. Burn rate is not fuel consumption per tick; heat may be -1 when unlit.",
      "example": "{\"Burn_Rate\":0.5,\"Heat\":1.5,\"Output_Strength\":9,\"Fluid_Amount\":500}",
      "mod": "Create Diesel Generators",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Burn Rate: valve opening, 0–1; it is not fuel consumption per tick.",
            "Heat: native heat level; an unlit burner may report −1. Output Strength: current native output signal strength, 0–15.",
            "Fluid Amount: currently stored fluid, in mB. Tank Capacity: maximum fluid storage in mB; 1000 mB equals one bucket.",
            "Fluid Name: localized name of the stored fluid. Fluid ID: registry ID of that fluid. Name/ID are empty for an empty tank."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"Burn_Rate\":0.5,\"Heat\":1.5,\"Output_Strength\":9,\"Fluid_Amount\":500}"
        }
      ]
    },
    {
      "name": "Pumpjack Hole",
      "group": "Diesel Generators",
      "description": "Read oil reserves using the original integer B text (1 B=1000 mB). Fractions of a bucket are discarded by the original reading.",
      "example": "500B",
      "mod": "Create Diesel Generators",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Oil reserves are reported using the native whole-bucket text: 1 B = 1000 mB. The native source discards the fractional bucket rather than rounding it."
          ]
        },
        {
          "heading": "Example",
          "code": "500B"
        }
      ]
    },
    {
      "name": "Horizontal Fluid Tank (boiler structure)",
      "group": "Create: Connected",
      "description": "Boiler status",
      "example": "3/5",
      "mod": "Create: Connected",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Boiler status: native connected-boiler summary, rather than FE energy-storage capacity."
          ]
        },
        {
          "heading": "Example",
          "code": "3/5"
        }
      ]
    },
    {
      "name": "Note Block",
      "group": "Vanilla",
      "description": "Pitch",
      "example": "12",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Pitch: integer note index 0–24, low to high; this is a semitone index, not a frequency in hertz."
          ]
        },
        {
          "heading": "Example",
          "code": "12"
        }
      ]
    },
    {
      "name": "Target",
      "group": "Vanilla",
      "description": "Redstone strength",
      "example": "7",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Redstone Strength: the block’s current signal level, 0–15."
          ]
        },
        {
          "heading": "Example",
          "code": "7"
        }
      ]
    },
    {
      "name": "Respawn Anchor",
      "group": "Vanilla",
      "description": "Death count for each player",
      "example": "Steve · 3",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Each displayed player name is paired with that player’s death count. This is the selected native display source’s score-like output, rather than the anchor’s respawn charge."
          ]
        },
        {
          "heading": "Example",
          "code": "Steve · 3"
        }
      ]
    },
    {
      "name": "Command Block (selected scoreboard objective)",
      "group": "Vanilla",
      "description": "Player score",
      "example": "Steve · 42",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "The selected objective chooses which scoreboard value is read. Each displayed player name identifies the score owner; the adjacent number is that player’s score in the chosen objective."
          ]
        },
        {
          "heading": "Example",
          "code": "Steve · 42"
        }
      ]
    },
    {
      "name": "Enchanting Table",
      "group": "Vanilla",
      "description": "Maximum enchantment cost",
      "example": "15",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Maximum Enchantment Cost: the native available enchantment-cost reading for the table’s current surroundings; this is not a player’s current experience."
          ]
        },
        {
          "heading": "Example",
          "code": "15"
        }
      ]
    },
    {
      "name": "CC:Tweaked Computer",
      "group": "CCT",
      "description": "Screen text",
      "example": "ready",
      "mod": "CC:Tweaked",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Screen Text: the computer terminal’s text content. AFN does not execute that text as a command."
          ]
        },
        {
          "heading": "Example",
          "code": "ready"
        }
      ]
    },
    {
      "name": "Record Player",
      "group": "NetMusic",
      "description": "Read playback state, song information and lyrics. Select the required fields individually in the read dropdown. A single selection outputs its original value; multiple selections form JSON.",
      "fields": "Playback state, song title, artist, translated title, disc duration, elapsed time, remaining time, playback progress, current lyrics, all lyrics, song URL, loop playback, redstone state, VIP song, read-only disc, disc present",
      "example": "{\"Title\":\"Example Song\",\"Artists\":\"Example Artist\",\"Playing\":true,\"Progress\":25}",
      "mod": "NetMusic",
      "sections": [
        {
          "heading": "Read result example",
          "code": "{\"Title\":\"Example Song\",\"Artists\":\"Example Artist\",\"Playing\":true,\"Progress\":25}"
        },
        {
          "heading": "Duration and progress",
          "paragraphs": [
            "Durations are in seconds; playback progress ranges from 0 to 100. Elapsed time, remaining time and progress are estimated from the server countdown rather than exact audio time."
          ]
        },
        {
          "heading": "Lyrics and updates",
          "paragraphs": [
            "Unselected fields are not sampled and do not request lyrics. Lyrics are available only for supported NetEase Cloud Music songs; when selected, they are fetched asynchronously and cached. The result is empty when unavailable or the song has no lyrics. If all lyrics exceed 1024 characters or 4096 bytes, the output is \"Lyrics exceed the channel length limit\"."
          ]
        },
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Playing: native playback state, true/false. Title: song title. Artists: artist names joined as text. Translated title: the disc’s alternate/translated title, if present.",
            "Duration: disc duration in seconds. Elapsed: estimated played seconds. Remaining: estimated seconds left. Progress: estimated percentage from 0 to 100.",
            "Current lyric: lyric line at the estimated playback time. Lyrics: complete available lyric text. Missing/unsupported lyrics return empty text; overlong full lyrics return the length-limit message.",
            "Source: song URL stored on the disc. Loop: native loop-enabled state. Redstone: whether the player detects a redstone signal.",
            "VIP: the disc’s VIP-song flag. Read only: whether its song data is read-only. Has disc: whether the player’s disc slot is occupied; these flags are booleans, not access-permission commands.",
            "With multiple selections, JSON keys follow the runtime field labels, with punctuation/spaces replaced by underscores. The example below uses English labels; use the actual preview’s keys on your server."
          ]
        }
      ]
    },
    {
      "name": "Broadcast Speaker",
      "group": "NetMusic",
      "description": "Read one JSON snapshot of the speaker’s configured live-stream URL, name, range and broadcasting state.",
      "example": "{\"url\":\"https://example.com/radio.m3u8\",\"name\":\"Factory Radio\",\"range\":64,\"broadcasting\":true}",
      "mod": "NetMusic",
      "fields": "url, name, range, broadcasting (one JSON reading)",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "url: configured live-stream URL (text). name: display name (text). range: broadcast radius in whole blocks. broadcasting: true while broadcasting, false otherwise.",
            "These keys are one JSON reading, not four selectable sources. Extract a field with output syntax, such as ${$.url} for the URL or ${$.broadcasting} for playback state."
          ],
          "code": "{\"url\":\"https://example.com/radio.m3u8\",\"name\":\"Factory Radio\",\"range\":64,\"broadcasting\":true}"
        }
      ]
    },
    {
      "name": "Radar Bearing",
      "group": "Create: Radar",
      "description": "Read the device reported contacts, retaining jamming offsets and synthetic contacts rather than independently scanning the world. Also exposes running state, range, sweep angle/speed, input RPM and dish count.",
      "example": "[[128,64,-32],[160,70,-20]]",
      "mod": "Create: Radar 5.0.0+",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Coordinate Array: [[x,y,z],...] using world positions only, without names or target IDs. Map JSON stores the same positions as points:[{position:[x,y,z]},...].",
            "Detailed Contacts returns tracks. id identifies a real contact; position is its world [x,y,z], velocity is [vx,vy,vz] in blocks/tick, category is its native category, scanned_time its scan game tick, entity_type its reported entity type, friendly its friendly flag and synthetic its generated-contact flag. Unavailable fields are omitted.",
            "total_count counts all source contacts; returned_count counts entries returned; truncated=true means the quantity or length budget omitted contacts. Point Count/Total Point Count report the source total. Returned Point Count/Points Truncated/Points Summary use Coordinate Array capacity, which can differ from Detailed Contacts capacity.",
            "Target Position/ID/Velocity/Category/Is Friendly describe the selected contact, not the first candidate. Monitors use their own selection; scanning radars and Network Controllers use the network selection. Missing selections or metadata return empty.",
            "Linked reports whether a radar network resolves. Radar Count/Monitor Count/Weapon Count count its endpoints. A standalone device can report contacts without a network or selected target.",
            "Running: radar operation. Detection Range: blocks. Current Angle: sweep degrees. Sweep Angular Speed: degrees/tick. Input RPM: rotational input. Dish Count: recognized dishes in the assembled structure.",
            "Points Summary returns total_count, returned_count, truncated and format; format=\"points_array\" means the counts use Coordinate Array capacity."
          ]
        },
        {
          "heading": "Coordinate Array",
          "paragraphs": [
            "Select only Coordinate Array under automatic reading. Its world x,y,z positions feed directly into a Bridge map or AFN Radar; no conversion syntax is needed."
          ],
          "code": "[[128,64,-32],[160,70,-20]]"
        },
        {
          "heading": "Map JSON",
          "paragraphs": [
            "Map JSON includes points plus total_count, returned_count and truncated. It can be displayed in a Bridge map or AFN Radar, or sent as a Pager map message. When combined with other readings, extract the map field with channel output syntax before passing it to a map."
          ],
          "code": "{\"points\":[{\"position\":[128,64,-32]},{\"position\":[160,70,-20]}],\"total_count\":2,\"returned_count\":2,\"truncated\":false}"
        },
        {
          "heading": "Detailed Contacts and Limits",
          "paragraphs": [
            "Detailed Contacts is a separate reading returning tracks. Each entry includes id, position, velocity and available category, scanned_time, entity_type, friendly and synthetic fields; unknown metadata is omitted. The detailed-contact wrapper is not itself a map format.",
            "Only selected fields are sampled; contact snapshots are shared and refresh at most once per 5 ticks. Count-only readings do not build geometry JSON. Capacity limits remove whole points/contacts rather than cutting JSON text. Standalone Returned Point Count/Points Truncated describe Coordinate Array; other formats carry their own metadata."
          ],
          "code": "{\"tracks\":[{\"id\":\"123e4567-e89b-12d3-a456-426614174000\",\"position\":[128,64,-32],\"velocity\":[0,0,0],\"category\":\"PLAYER\",\"friendly\":false}],\"total_count\":1,\"returned_count\":1,\"truncated\":false}"
        },
        {
          "heading": "Detailed Contacts JSON: fields and extraction",
          "paragraphs": [
            "The example contains one candidate. id is a real target identity string, not a frequency, item ID, player name or list index. Replace the illustrative UUID with an actual returned ID.",
            "With only Detailed Contacts selected, ${$.tracks[0].id} reads the first ID; indexing starts at 0. Lists are sorted by ID, so [0] is not necessarily nearest, most dangerous or selected. truncated=true means the list is incomplete."
          ],
          "code": "{\"tracks\":[{\"position\":[128,64,-32],\"id\":\"f3b1a6a0-1dbd-4d59-9bd0-0d27bb230f79\",\"velocity\":[0.2,0,0],\"category\":\"PLAYER\",\"friendly\":false,\"synthetic\":false}],\"total_count\":1,\"returned_count\":1,\"truncated\":false}"
        }
      ]
    },
    {
      "name": "Plane Radar",
      "group": "Create: Radar",
      "description": "Read the device reported contacts, retaining jamming offsets and synthetic contacts rather than independently scanning the world. Also exposes running state, range and sweep angle; orientation follows the containing structure.",
      "example": "[[128,64,-32],[160,70,-20]]",
      "mod": "Create: Radar 5.0.0+",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Coordinate Array: [[x,y,z],...] using world positions only, without names or target IDs. Map JSON stores the same positions as points:[{position:[x,y,z]},...].",
            "Detailed Contacts returns tracks. id identifies a real contact; position is its world [x,y,z], velocity is [vx,vy,vz] in blocks/tick, category is its native category, scanned_time its scan game tick, entity_type its reported entity type, friendly its friendly flag and synthetic its generated-contact flag. Unavailable fields are omitted.",
            "total_count counts all source contacts; returned_count counts entries returned; truncated=true means the quantity or length budget omitted contacts. Point Count/Total Point Count report the source total. Returned Point Count/Points Truncated/Points Summary use Coordinate Array capacity, which can differ from Detailed Contacts capacity.",
            "Target Position/ID/Velocity/Category/Is Friendly describe the selected contact, not the first candidate. Monitors use their own selection; scanning radars and Network Controllers use the network selection. Missing selections or metadata return empty.",
            "Linked reports whether a radar network resolves. Radar Count/Monitor Count/Weapon Count count its endpoints. A standalone device can report contacts without a network or selected target.",
            "Running: radar operation. Detection Range: blocks. Current Angle: sweep degrees. Sweep Angular Speed: degrees/tick. Input RPM: available rotational input.",
            "Points Summary returns total_count, returned_count, truncated and format; format=\"points_array\" means the counts use Coordinate Array capacity."
          ]
        },
        {
          "heading": "Coordinate Array",
          "paragraphs": [
            "Select only Coordinate Array under automatic reading. Its world x,y,z positions feed directly into a Bridge map or AFN Radar; no conversion syntax is needed."
          ],
          "code": "[[128,64,-32],[160,70,-20]]"
        },
        {
          "heading": "Map JSON",
          "paragraphs": [
            "Map JSON includes points plus total_count, returned_count and truncated. It can be displayed in a Bridge map or AFN Radar, or sent as a Pager map message. When combined with other readings, extract the map field with channel output syntax before passing it to a map."
          ],
          "code": "{\"points\":[{\"position\":[128,64,-32]},{\"position\":[160,70,-20]}],\"total_count\":2,\"returned_count\":2,\"truncated\":false}"
        },
        {
          "heading": "Detailed Contacts and Limits",
          "paragraphs": [
            "Detailed Contacts is a separate reading returning tracks. Each entry includes id, position, velocity and available category, scanned_time, entity_type, friendly and synthetic fields; unknown metadata is omitted. The detailed-contact wrapper is not itself a map format.",
            "Only selected fields are sampled; contact snapshots are shared and refresh at most once per 5 ticks. Count-only readings do not build geometry JSON. Capacity limits remove whole points/contacts rather than cutting JSON text. Standalone Returned Point Count/Points Truncated describe Coordinate Array; other formats carry their own metadata."
          ],
          "code": "{\"tracks\":[{\"id\":\"123e4567-e89b-12d3-a456-426614174000\",\"position\":[128,64,-32],\"velocity\":[0,0,0],\"category\":\"PLAYER\",\"friendly\":false}],\"total_count\":1,\"returned_count\":1,\"truncated\":false}"
        },
        {
          "heading": "Detailed Contacts JSON: fields and extraction",
          "paragraphs": [
            "The example contains one candidate. id is a real target identity string, not a frequency, item ID, player name or list index. Replace the illustrative UUID with an actual returned ID.",
            "With only Detailed Contacts selected, ${$.tracks[0].id} reads the first ID; indexing starts at 0. Lists are sorted by ID, so [0] is not necessarily nearest, most dangerous or selected. truncated=true means the list is incomplete."
          ],
          "code": "{\"tracks\":[{\"position\":[128,64,-32],\"id\":\"f3b1a6a0-1dbd-4d59-9bd0-0d27bb230f79\",\"velocity\":[0.2,0,0],\"category\":\"PLAYER\",\"friendly\":false,\"synthetic\":false}],\"total_count\":1,\"returned_count\":1,\"truncated\":false}"
        }
      ]
    },
    {
      "name": "Sky Radar",
      "group": "Create: Radar",
      "description": "Read the device reported contacts, retaining jamming offsets and synthetic contacts rather than independently scanning the world. Also exposes range, sweep angle, input RPM, dish count, assembly and manual-orientation state.",
      "example": "[[128,64,-32],[160,70,-20]]",
      "mod": "Create: Radar 5.0.0+",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Coordinate Array: [[x,y,z],...] using world positions only, without names or target IDs. Map JSON stores the same positions as points:[{position:[x,y,z]},...].",
            "Detailed Contacts returns tracks. id identifies a real contact; position is its world [x,y,z], velocity is [vx,vy,vz] in blocks/tick, category is its native category, scanned_time its scan game tick, entity_type its reported entity type, friendly its friendly flag and synthetic its generated-contact flag. Unavailable fields are omitted.",
            "total_count counts all source contacts; returned_count counts entries returned; truncated=true means the quantity or length budget omitted contacts. Point Count/Total Point Count report the source total. Returned Point Count/Points Truncated/Points Summary use Coordinate Array capacity, which can differ from Detailed Contacts capacity.",
            "Target Position/ID/Velocity/Category/Is Friendly describe the selected contact, not the first candidate. Monitors use their own selection; scanning radars and Network Controllers use the network selection. Missing selections or metadata return empty.",
            "Linked reports whether a radar network resolves. Radar Count/Monitor Count/Weapon Count count its endpoints. A standalone device can report contacts without a network or selected target.",
            "Running: current operation. Detection Range: blocks. Current Angle: sweep degrees. Sweep Angular Speed: degrees/tick. Input RPM: rotational input. Dish Count: dishes in the structure. Assembled: structure assembled. Manual Orientation: whether manual yaw overrides shaft-driven rotation.",
            "Points Summary returns total_count, returned_count, truncated and format; format=\"points_array\" means the counts use Coordinate Array capacity."
          ]
        },
        {
          "heading": "Coordinate Array",
          "paragraphs": [
            "Select only Coordinate Array under automatic reading. Its world x,y,z positions feed directly into a Bridge map or AFN Radar; no conversion syntax is needed."
          ],
          "code": "[[128,64,-32],[160,70,-20]]"
        },
        {
          "heading": "Map JSON",
          "paragraphs": [
            "Map JSON includes points plus total_count, returned_count and truncated. It can be displayed in a Bridge map or AFN Radar, or sent as a Pager map message. When combined with other readings, extract the map field with channel output syntax before passing it to a map."
          ],
          "code": "{\"points\":[{\"position\":[128,64,-32]},{\"position\":[160,70,-20]}],\"total_count\":2,\"returned_count\":2,\"truncated\":false}"
        },
        {
          "heading": "Detailed Contacts and Limits",
          "paragraphs": [
            "Detailed Contacts is a separate reading returning tracks. Each entry includes id, position, velocity and available category, scanned_time, entity_type, friendly and synthetic fields; unknown metadata is omitted. The detailed-contact wrapper is not itself a map format.",
            "Only selected fields are sampled; contact snapshots are shared and refresh at most once per 5 ticks. Count-only readings do not build geometry JSON. Capacity limits remove whole points/contacts rather than cutting JSON text. Standalone Returned Point Count/Points Truncated describe Coordinate Array; other formats carry their own metadata."
          ],
          "code": "{\"tracks\":[{\"id\":\"123e4567-e89b-12d3-a456-426614174000\",\"position\":[128,64,-32],\"velocity\":[0,0,0],\"category\":\"PLAYER\",\"friendly\":false}],\"total_count\":1,\"returned_count\":1,\"truncated\":false}"
        },
        {
          "heading": "Detailed Contacts JSON: fields and extraction",
          "paragraphs": [
            "The example contains one candidate. id is a real target identity string, not a frequency, item ID, player name or list index. Replace the illustrative UUID with an actual returned ID.",
            "With only Detailed Contacts selected, ${$.tracks[0].id} reads the first ID; indexing starts at 0. Lists are sorted by ID, so [0] is not necessarily nearest, most dangerous or selected. truncated=true means the list is incomplete."
          ],
          "code": "{\"tracks\":[{\"position\":[128,64,-32],\"id\":\"f3b1a6a0-1dbd-4d59-9bd0-0d27bb230f79\",\"velocity\":[0.2,0,0],\"category\":\"PLAYER\",\"friendly\":false,\"synthetic\":false}],\"total_count\":1,\"returned_count\":1,\"truncated\":false}"
        }
      ]
    },
    {
      "name": "Sonar Bearing",
      "group": "Create: Radar",
      "description": "Read the device reported contacts, retaining jamming offsets and synthetic contacts rather than independently scanning the world. Also exposes range, sweep angle, input RPM, sensor count, assembly and structure validity.",
      "example": "[[128,64,-32],[160,70,-20]]",
      "mod": "Create: Radar 5.0.0+",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Coordinate Array: [[x,y,z],...] using world positions only, without names or target IDs. Map JSON stores the same positions as points:[{position:[x,y,z]},...].",
            "Detailed Contacts returns tracks. id identifies a real contact; position is its world [x,y,z], velocity is [vx,vy,vz] in blocks/tick, category is its native category, scanned_time its scan game tick, entity_type its reported entity type, friendly its friendly flag and synthetic its generated-contact flag. Unavailable fields are omitted.",
            "total_count counts all source contacts; returned_count counts entries returned; truncated=true means the quantity or length budget omitted contacts. Point Count/Total Point Count report the source total. Returned Point Count/Points Truncated/Points Summary use Coordinate Array capacity, which can differ from Detailed Contacts capacity.",
            "Target Position/ID/Velocity/Category/Is Friendly describe the selected contact, not the first candidate. Monitors use their own selection; scanning radars and Network Controllers use the network selection. Missing selections or metadata return empty.",
            "Linked reports whether a radar network resolves. Radar Count/Monitor Count/Weapon Count count its endpoints. A standalone device can report contacts without a network or selected target.",
            "Running: sonar operation. Detection Range: blocks. Current Angle: sweep degrees. Sweep Angular Speed: degrees/tick. Input RPM: rotational input. Sensor Count: recognized sonar sensors. Assembled: structure assembled. Structure Valid: native structure-validation result.",
            "Points Summary returns total_count, returned_count, truncated and format; format=\"points_array\" means the counts use Coordinate Array capacity."
          ]
        },
        {
          "heading": "Coordinate Array",
          "paragraphs": [
            "Select only Coordinate Array under automatic reading. Its world x,y,z positions feed directly into a Bridge map or AFN Radar; no conversion syntax is needed."
          ],
          "code": "[[128,64,-32],[160,70,-20]]"
        },
        {
          "heading": "Map JSON",
          "paragraphs": [
            "Map JSON includes points plus total_count, returned_count and truncated. It can be displayed in a Bridge map or AFN Radar, or sent as a Pager map message. When combined with other readings, extract the map field with channel output syntax before passing it to a map."
          ],
          "code": "{\"points\":[{\"position\":[128,64,-32]},{\"position\":[160,70,-20]}],\"total_count\":2,\"returned_count\":2,\"truncated\":false}"
        },
        {
          "heading": "Detailed Contacts and Limits",
          "paragraphs": [
            "Detailed Contacts is a separate reading returning tracks. Each entry includes id, position, velocity and available category, scanned_time, entity_type, friendly and synthetic fields; unknown metadata is omitted. The detailed-contact wrapper is not itself a map format.",
            "Only selected fields are sampled; contact snapshots are shared and refresh at most once per 5 ticks. Count-only readings do not build geometry JSON. Capacity limits remove whole points/contacts rather than cutting JSON text. Standalone Returned Point Count/Points Truncated describe Coordinate Array; other formats carry their own metadata."
          ],
          "code": "{\"tracks\":[{\"id\":\"123e4567-e89b-12d3-a456-426614174000\",\"position\":[128,64,-32],\"velocity\":[0,0,0],\"category\":\"PLAYER\",\"friendly\":false}],\"total_count\":1,\"returned_count\":1,\"truncated\":false}"
        },
        {
          "heading": "Detailed Contacts JSON: fields and extraction",
          "paragraphs": [
            "The example contains one candidate. id is a real target identity string, not a frequency, item ID, player name or list index. Replace the illustrative UUID with an actual returned ID.",
            "With only Detailed Contacts selected, ${$.tracks[0].id} reads the first ID; indexing starts at 0. Lists are sorted by ID, so [0] is not necessarily nearest, most dangerous or selected. truncated=true means the list is incomplete."
          ],
          "code": "{\"tracks\":[{\"position\":[128,64,-32],\"id\":\"f3b1a6a0-1dbd-4d59-9bd0-0d27bb230f79\",\"velocity\":[0.2,0,0],\"category\":\"PLAYER\",\"friendly\":false,\"synthetic\":false}],\"total_count\":1,\"returned_count\":1,\"truncated\":false}"
        }
      ]
    },
    {
      "name": "Radar Monitor",
      "group": "Create: Radar",
      "description": "Read merged contacts from the actual display cache, selected target, link state and linked device counts. Joined monitors resolve their controller; the display cache can differ from individual radar reports.",
      "example": "{\"points\":[{\"position\":[128,64,-32]}],\"total_count\":1,\"returned_count\":1,\"truncated\":false}",
      "mod": "Create: Radar 5.0.0+",
      "sections": [
        {
          "heading": "Coordinate Array",
          "paragraphs": [
            "Select only Coordinate Array under automatic reading. Its world x,y,z positions feed directly into a Bridge map or AFN Radar; no conversion syntax is needed."
          ],
          "code": "[[128,64,-32],[160,70,-20]]"
        },
        {
          "heading": "Map JSON",
          "paragraphs": [
            "Map JSON includes points plus total_count, returned_count and truncated. It can be displayed in a Bridge map or AFN Radar, or sent as a Pager map message. When combined with other readings, extract the map field with channel output syntax before passing it to a map."
          ],
          "code": "{\"points\":[{\"position\":[128,64,-32]},{\"position\":[160,70,-20]}],\"total_count\":2,\"returned_count\":2,\"truncated\":false}"
        },
        {
          "heading": "Detailed Contacts and Limits",
          "paragraphs": [
            "Detailed Contacts is a separate reading returning tracks. Each entry includes id, position, velocity and available category, scanned_time, entity_type, friendly and synthetic fields; unknown metadata is omitted. The detailed-contact wrapper is not itself a map format.",
            "Only selected fields are sampled; contact snapshots are shared and refresh at most once per 5 ticks. Count-only readings do not build geometry JSON. Capacity limits remove whole points/contacts rather than cutting JSON text. Standalone Returned Point Count/Points Truncated describe Coordinate Array; other formats carry their own metadata."
          ],
          "code": "{\"tracks\":[{\"id\":\"123e4567-e89b-12d3-a456-426614174000\",\"position\":[128,64,-32],\"velocity\":[0,0,0],\"category\":\"PLAYER\",\"friendly\":false}],\"total_count\":1,\"returned_count\":1,\"truncated\":false}"
        },
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Coordinate Array: [[x,y,z],...] using absolute world positions. It carries coordinates only, with no IDs or per-contact metadata.",
            "Map JSON: points contains objects whose position is [x,y,z]. total_count is the total reported count, returned_count counts complete returned entries, and truncated reports whether some entries were omitted for capacity limits.",
            "Detailed Contacts: tracks is the returned contact array. Each tracks[i].id is that contact’s real identity text; position is its world position and velocity is [vx,vy,vz] in blocks per tick.",
            "Additional detailed fields appear only when available: category is the native category, scanned_time is the native scan game-tick timestamp, entity_type identifies the reported entity/contact type, friendly is the friendly-identification result, and synthetic marks a generated/false contact.",
            "Point Count/Total Point Count count all reported contacts. Returned Point Count/Points Truncated describe how many fit in Coordinate Array; Map JSON and Detailed Contacts carry their own returned_count/truncated values.",
            "Points Summary: format identifies points_array; total_count is the report total, returned_count is the coordinate-array count and truncated signals omitted points.",
            "Target ID identifies only the currently selected contact, not every detected contact. Target Position is its x,y,z; Target Velocity is vx,vy,vz in blocks/tick; Target Category is its native category and Target Is Friendly is the available identification result. Missing selections/metadata return empty text.",
            "Detailed lists are ordered by ID and may be truncated. Index [0] means the first returned entry, not the closest, most dangerous or selected contact. Select only Detailed Contacts to use the direct $.tracks path; multiple readings add a localized outer wrapper.",
            "Running: whether any displayed radar snapshot reports running. Detection Range: its displayed radar range in blocks. Multi-block monitors resolve their controller block.",
            "Linked: whether its native radar-network connection resolves. Radar Count/Monitor Count/Weapon Count: corresponding endpoint counts in that network."
          ]
        },
        {
          "heading": "Detailed Contacts JSON: fields and extraction",
          "paragraphs": [
            "This example shows one candidate. id is a real target identity string, not a frequency, item ID, player name or list index. Replace the illustrative UUID below with an actual returned ID; do not invent one.",
            "With only Detailed Contacts selected, ${$.tracks[0].id} reads the first returned ID; indexing starts at 0. Entries are sorted by ID, so [0] does not imply the nearest, most dangerous or selected target. truncated=true means the list is incomplete."
          ],
          "code": "{\"tracks\":[{\"position\":[128,64,-32],\"id\":\"f3b1a6a0-1dbd-4d59-9bd0-0d27bb230f79\",\"velocity\":[0.2,0,0],\"category\":\"PLAYER\",\"friendly\":false,\"synthetic\":false}],\"total_count\":1,\"returned_count\":1,\"truncated\":false}"
        },
        {
          "heading": "Example: relay the selected target",
          "paragraphs": [
            "Select a detected target in the native Radar Monitor. Attach a reading Mailbox to that monitor or its Network Controller and select only Target ID. Empty means no readable selection; use the returned identity rather than a player name.",
            "Send it to a receiving Mailbox with Automatic Output pointing at the destination Network Controller or Radar Monitor. Use the syntax below and activate the signal. The destination network must still resolve that contact; native targeting and firing rules apply to the whole network."
          ],
          "code": "{\"target_id\":\"${$[0]}\"}"
        },
        {
          "heading": "Example: choose a candidate",
          "paragraphs": [
            "Select only Detailed Contacts and identify the desired track by position or category. The example selects tracks[0]; use the required index or an actual returned id instead.",
            "Coordinate Array and Map JSON have no IDs. Multiple readings add localized outer keys, so $.tracks is no longer at the root; use the preview’s keys or keep this example on a single reading."
          ],
          "code": "{\"target_id\":\"${$.tracks[0].id}\"}"
        },
        {
          "heading": "Example",
          "code": "{\"points\":[{\"position\":[128,64,-32]}],\"total_count\":1,\"returned_count\":1,\"truncated\":false}"
        }
      ]
    },
    {
      "name": "Network Controller",
      "group": "Create: Radar",
      "description": "Read reported contacts from linked radars, the selected target, whether it was automatically selected, and radar/monitor/weapon counts. Target position, ID, velocity, category and friendliness can be selected separately; missing targets or metadata produce empty values.",
      "example": "contact_id",
      "mod": "Create: Radar 5.0.0+",
      "sections": [
        {
          "heading": "Coordinate Array",
          "paragraphs": [
            "Select only Coordinate Array under automatic reading. Its world x,y,z positions feed directly into a Bridge map or AFN Radar; no conversion syntax is needed."
          ],
          "code": "[[128,64,-32],[160,70,-20]]"
        },
        {
          "heading": "Map JSON",
          "paragraphs": [
            "Map JSON includes points plus total_count, returned_count and truncated. It can be displayed in a Bridge map or AFN Radar, or sent as a Pager map message. When combined with other readings, extract the map field with channel output syntax before passing it to a map."
          ],
          "code": "{\"points\":[{\"position\":[128,64,-32]},{\"position\":[160,70,-20]}],\"total_count\":2,\"returned_count\":2,\"truncated\":false}"
        },
        {
          "heading": "Detailed Contacts and Limits",
          "paragraphs": [
            "Detailed Contacts is a separate reading returning tracks. Each entry includes id, position, velocity and available category, scanned_time, entity_type, friendly and synthetic fields; unknown metadata is omitted. The detailed-contact wrapper is not itself a map format.",
            "Only selected fields are sampled; contact snapshots are shared and refresh at most once per 5 ticks. Count-only readings do not build geometry JSON. Capacity limits remove whole points/contacts rather than cutting JSON text. Standalone Returned Point Count/Points Truncated describe Coordinate Array; other formats carry their own metadata."
          ],
          "code": "{\"tracks\":[{\"id\":\"123e4567-e89b-12d3-a456-426614174000\",\"position\":[128,64,-32],\"velocity\":[0,0,0],\"category\":\"PLAYER\",\"friendly\":false}],\"total_count\":1,\"returned_count\":1,\"truncated\":false}"
        },
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Coordinate Array: [[x,y,z],...] using absolute world positions. It carries coordinates only, with no IDs or per-contact metadata.",
            "Map JSON: points contains objects whose position is [x,y,z]. total_count is the total reported count, returned_count counts complete returned entries, and truncated reports whether some entries were omitted for capacity limits.",
            "Detailed Contacts: tracks is the returned contact array. Each tracks[i].id is that contact’s real identity text; position is its world position and velocity is [vx,vy,vz] in blocks per tick.",
            "Additional detailed fields appear only when available: category is the native category, scanned_time is the native scan game-tick timestamp, entity_type identifies the reported entity/contact type, friendly is the friendly-identification result, and synthetic marks a generated/false contact.",
            "Point Count/Total Point Count count all reported contacts. Returned Point Count/Points Truncated describe how many fit in Coordinate Array; Map JSON and Detailed Contacts carry their own returned_count/truncated values.",
            "Points Summary: format identifies points_array; total_count is the report total, returned_count is the coordinate-array count and truncated signals omitted points.",
            "Target ID identifies only the currently selected contact, not every detected contact. Target Position is its x,y,z; Target Velocity is vx,vy,vz in blocks/tick; Target Category is its native category and Target Is Friendly is the available identification result. Missing selections/metadata return empty text.",
            "Detailed lists are ordered by ID and may be truncated. Index [0] means the first returned entry, not the closest, most dangerous or selected contact. Select only Detailed Contacts to use the direct $.tracks path; multiple readings add a localized outer wrapper.",
            "Automatically Selected Target: whether the current target was selected automatically; this is not the auto_target filter switch.",
            "Linked: native network connection state. Radar Count/Monitor Count/Weapon Count: the corresponding connected endpoint counts."
          ]
        },
        {
          "heading": "Detailed Contacts JSON: fields and extraction",
          "paragraphs": [
            "This example shows one candidate. id is a real target identity string, not a frequency, item ID, player name or list index. Replace the illustrative UUID below with an actual returned ID; do not invent one.",
            "With only Detailed Contacts selected, ${$.tracks[0].id} reads the first returned ID; indexing starts at 0. Entries are sorted by ID, so [0] does not imply the nearest, most dangerous or selected target. truncated=true means the list is incomplete."
          ],
          "code": "{\"tracks\":[{\"position\":[128,64,-32],\"id\":\"f3b1a6a0-1dbd-4d59-9bd0-0d27bb230f79\",\"velocity\":[0.2,0,0],\"category\":\"PLAYER\",\"friendly\":false,\"synthetic\":false}],\"total_count\":1,\"returned_count\":1,\"truncated\":false}"
        },
        {
          "heading": "Example: relay the selected target",
          "paragraphs": [
            "Select a detected target in the native Radar Monitor. Attach a reading Mailbox to that monitor or its Network Controller and select only Target ID. Empty means no readable selection; use the returned identity rather than a player name.",
            "Send it to a receiving Mailbox with Automatic Output pointing at the destination Network Controller or Radar Monitor. Use the syntax below and activate the signal. The destination network must still resolve that contact; native targeting and firing rules apply to the whole network."
          ],
          "code": "{\"target_id\":\"${$[0]}\"}"
        },
        {
          "heading": "Example: choose a candidate",
          "paragraphs": [
            "Select only Detailed Contacts and identify the desired track by position or category. The example selects tracks[0]; use the required index or an actual returned id instead.",
            "Coordinate Array and Map JSON have no IDs. Multiple readings add localized outer keys, so $.tracks is no longer at the root; use the preview’s keys or keep this example on a single reading."
          ],
          "code": "{\"target_id\":\"${$.tracks[0].id}\"}"
        }
      ]
    },
    {
      "name": "Auto Yaw Controller",
      "group": "Create: Radar",
      "description": "Running state, input RPM, target/requested angle, minimum/maximum angle, arrival/alignment, limit constraints and linked device counts. Angles use degrees.",
      "example": "90",
      "mod": "Create: Radar 5.0.0+",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Running: controller movement state. Input RPM: available rotational drive, not a promise that the mechanism can instantly reach its command.",
            "Requested Angle: the request received by this controller, in degrees. Target Angle: its angle after effective movement-limit constraints. They are commands, not the cannon’s measured physical angle.",
            "Minimum Angle/Maximum Angle: configured movement limits in degrees. Constrained by Limits: whether the requested angle was constrained by the effective limits.",
            "At Target Angle: native single-axis arrival test. Aligned: native single-axis firing-alignment test. Neither proves that a complete, current ballistic solution exists.",
            "Linked and Radar Count/Monitor Count/Weapon Count: resolved network connection and endpoint counts. Target ID and Detailed Contacts are read from radar/network/monitor blocks, not from this controller."
          ]
        },
        {
          "heading": "Example",
          "code": "90"
        }
      ]
    },
    {
      "name": "Auto Pitch / T-Pitch Controller",
      "group": "Create: Radar",
      "description": "The same readings as Auto Yaw Controllers, plus engagement range. Reads existing device state without solving additional ballistics in the Mailbox.",
      "example": "90",
      "mod": "Create: Radar 5.0.0+",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Running: controller movement state. Input RPM: available rotational drive, not a promise that the mechanism can instantly reach its command.",
            "Requested Angle: the request received by this controller, in degrees. Target Angle: its angle after effective movement-limit constraints. They are commands, not the cannon’s measured physical angle.",
            "Minimum Angle/Maximum Angle: configured movement limits in degrees. Constrained by Limits: whether the requested angle was constrained by the effective limits.",
            "At Target Angle: native single-axis arrival test. Aligned: native single-axis firing-alignment test. Neither proves that a complete, current ballistic solution exists.",
            "Linked and Radar Count/Monitor Count/Weapon Count: resolved network connection and endpoint counts. Target ID and Detailed Contacts are read from radar/network/monitor blocks, not from this controller.",
            "Engagement Range: native maximum engagement distance in blocks. T-Pitch can coordinate two weapon sides; a single controller angle is not both sides’ complete solution.",
            "During native compensated aiming these commands follow the original ballistic solver. When no usable solution exists, the native coordinate mode may still turn directly toward the target, or keep an old angle; an angle value alone must not be treated as a valid shot."
          ]
        },
        {
          "heading": "Example",
          "code": "90"
        }
      ]
    },
    {
      "name": "Fire Controller",
      "group": "Create: Radar",
      "description": "Read powered and firing state, as maintained by the original fire-control system.",
      "example": "false",
      "mod": "Create: Radar 5.0.0+",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Powered: the native firing-control request state. Firing: the native firing output state. Both are booleans; neither is an accumulated shot count."
          ]
        },
        {
          "heading": "Example",
          "code": "false"
        }
      ]
    },
    {
      "name": "Directional Jammer",
      "group": "Create: Radar",
      "description": "Read enabled/discharging states, current and target yaw/pitch, selected emitter and position, connection state and jamming profile. Emitter fields are empty when no target is selected.",
      "example": "false",
      "mod": "Create: Radar 5.0.0+",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Jammer Enabled: whether operation is allowed. Jammer Discharging: whether it is currently discharging. Current Yaw/Pitch are actual angles; Target Yaw/Pitch are requested angles, all in degrees.",
            "Selected Emitter: native emitter identity. Emitter Position: available world x,y,z text, not a JSON array. Jammer Linked: connection to the anti-radiation network. Missing emitter information returns empty.",
            "Jamming Status is native Profile[...] text, not JSON or a single state label. Select the boolean readings to check enabled or discharging states directly.",
            "jammerRpm: absolute input RPM. powerFraction: power relative to full-power RPM, 0–1. fullPowerRpm: RPM required for full power in the native settings.",
            "alignmentDegrees: angle to the target direction, 0–180 degrees. alignmentFactor: alignment coefficient, 0–1; higher when better aligned.",
            "clusterSize: size of the group sharing the jamming effect. stackingFactor: group-sharing coefficient. effectivenessFactor: native effect coefficient. These are algorithm results, not writable AFN parameters.",
            "outerStrength: base/guidance jamming strength. directionalStrength: directional jamming strength. severeStrength: severe jamming strength. severeProgress: progress into the severe-jamming range. These are native normalized results, not 0–15 redstone strength."
          ],
          "code": "Profile[jammerRpm=128.0, powerFraction=1.0, fullPowerRpm=128.0, alignmentDegrees=0.0, alignmentFactor=1.0, clusterSize=1, stackingFactor=1.0, effectivenessFactor=1.0, outerStrength=1.0, directionalStrength=1.0, severeStrength=1.0, severeProgress=1.0]"
        },
        {
          "heading": "Example",
          "code": "false"
        }
      ]
    },
    {
      "name": "Radar Warning Receiver",
      "group": "Create: Radar",
      "description": "Read warning strength, threat count and detailed warnings: emitter, radar type, bearing, signal strength and available lock/engagement/friendly information. This is a warning list, not a normal entity point cloud.",
      "example": "15",
      "mod": "Create: Radar 5.0.0+",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Warning Strength: native warning redstone level, 0–15. Threat Count: number of native reported warning contacts. Detailed Warnings: JSON containing contacts and count/truncation metadata.",
            "contacts[].source_id: emitter identity. radar_position: available emitter world [x,y,z]. radar_type: native radar-type identifier. bearing: emitter bearing in degrees; signal_strength: native warning-signal measurement, distinct from Warning Strength’s redstone output.",
            "lock_capable: source supports locking. within_radar_range: receiver is within the source’s native range. exact_locked: source reports an exact lock. engaged: source reports engagement. friendly: friendly-identification result. These booleans appear when available.",
            "total_count: all native warnings; returned_count: complete warning records included; truncated: capacity omitted some warnings. This contacts list is not a radar tracks list and source_id is not interchangeable with an ordinary target_id."
          ]
        },
        {
          "heading": "Example",
          "code": "15"
        }
      ]
    },
    {
      "name": "Identification Transponder",
      "group": "Create: Radar",
      "description": "Read the display name and identity-registration state of the containing loaded Sable structure. Identification codes are not exposed.",
      "example": "airship",
      "mod": "Create: Radar 5.0.0+",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Structure Name: registered display name of the containing loaded Sable structure. Identity Registered: whether that structure has a native identity record. The identification code is not exposed as a reading."
          ]
        },
        {
          "heading": "Example",
          "code": "airship"
        }
      ]
    },
    {
      "name": "Electric Motor",
      "group": "Electro Energetics",
      "description": "Actual and target speed (RPM), unlocked mode, load percentage and voltage (V). Target speed is empty in unlocked mode; internal codes are not RPM.",
      "example": "64",
      "sections": [
        {
          "heading": "Readings",
          "paragraphs": [
            "Actual and target speed (RPM), unlocked mode, load percentage and voltage (V). Target speed is empty in unlocked mode; internal codes are not RPM."
          ]
        },
        {
          "heading": "Usage",
          "paragraphs": [
            "Values omit units. Reading does not simulate circuits or load chunks."
          ]
        },
        {
          "heading": "Example single-field output",
          "code": "64"
        }
      ]
    },
    {
      "name": "Resistor / Potentiometers / Capacitor / High Voltage Capacitor / Inductor",
      "group": "Electro Energetics",
      "description": "Configured resistance (ohms), capacitance (F, including High Voltage Capacitors) or inductance (H). Potentiometers also expose opening percentage; their resistance reading is the configured maximum, not instantaneous equivalent resistance.",
      "example": "100",
      "sections": [
        {
          "heading": "Readings",
          "paragraphs": [
            "Configured resistance (ohms), capacitance (F, including High Voltage Capacitors) or inductance (H). Potentiometers also expose opening percentage; their resistance reading is the configured maximum, not instantaneous equivalent resistance."
          ]
        },
        {
          "heading": "Usage",
          "paragraphs": [
            "Values omit units. Reading does not simulate circuits or load chunks."
          ]
        },
        {
          "heading": "Example single-field output",
          "code": "100"
        }
      ]
    },
    {
      "name": "Creative Battery / Voltage Regulator / Converter",
      "group": "Electro Energetics",
      "description": "Target voltage (V). The regulator also exposes input/output voltage (V) and active power (W); the converter also exposes active power (W), preserving its native sign.",
      "example": "230",
      "sections": [
        {
          "heading": "Readings",
          "paragraphs": [
            "Target voltage (V). The regulator also exposes input/output voltage (V) and active power (W); the converter also exposes active power (W), preserving its native sign."
          ]
        },
        {
          "heading": "Usage",
          "paragraphs": [
            "Values omit units. Reading does not simulate circuits or load chunks."
          ]
        },
        {
          "heading": "Example single-field output",
          "code": "230"
        }
      ]
    },
    {
      "name": "Transformer / Transformer Core / Variacs",
      "group": "Electro Energetics",
      "description": "Transformers expose configured ratio, primary/secondary voltage (V) and active power (W). Cores expose local winding turns, voltages and power. Both variacs expose maximum ratio and opening percentage.",
      "example": "0.5",
      "sections": [
        {
          "heading": "Readings",
          "paragraphs": [
            "Transformers expose configured ratio, primary/secondary voltage (V) and active power (W). Cores expose local winding turns, voltages and power. Both variacs expose maximum ratio and opening percentage."
          ]
        },
        {
          "heading": "Usage",
          "paragraphs": [
            "Values omit units. Reading does not simulate circuits or load chunks."
          ]
        },
        {
          "heading": "Example single-field output",
          "code": "0.5"
        }
      ]
    },
    {
      "name": "Energy Meter / Tri-polar Energy Meter",
      "group": "Electro Energetics",
      "description": "Active power (W), total energy (kWh) and disconnected state (true/false). Read-only; billing totals and ownership are unchanged.",
      "example": "1.25",
      "sections": [
        {
          "heading": "Readings",
          "paragraphs": [
            "Active power (W), total energy (kWh) and disconnected state (true/false). Read-only; billing totals and ownership are unchanged."
          ]
        },
        {
          "heading": "Usage",
          "paragraphs": [
            "Values omit units. Reading does not simulate circuits or load chunks."
          ]
        },
        {
          "heading": "Example single-field output",
          "code": "1.25"
        }
      ]
    },
    {
      "name": "Voltmeter / Ammeter / Frequency Meter / Synchroscope",
      "group": "Electro Energetics",
      "description": "Voltage magnitude (V), current magnitude (A) or frequency (Hz). The synchroscope exposes native phase offset (degrees) and phase-order match (true/false).",
      "example": "230",
      "sections": [
        {
          "heading": "Readings",
          "paragraphs": [
            "Voltage magnitude (V), current magnitude (A) or frequency (Hz). The synchroscope exposes native phase offset (degrees) and phase-order match (true/false)."
          ]
        },
        {
          "heading": "Usage",
          "paragraphs": [
            "Values omit units. Reading does not simulate circuits or load chunks."
          ]
        },
        {
          "heading": "Example single-field output",
          "code": "230"
        }
      ]
    },
    {
      "name": "Accumulator",
      "group": "Electro Energetics",
      "description": "Total charge, nominal capacity and per-cell charge (C), plus state of charge (0–100%). Double-cell totals include both cells; cell 2 is 0 on single-cell devices. Charge is not FE or Wh.",
      "example": "75",
      "sections": [
        {
          "heading": "Readings",
          "paragraphs": [
            "Total charge, nominal capacity and per-cell charge (C), plus state of charge (0–100%). Double-cell totals include both cells; cell 2 is 0 on single-cell devices. Charge is not FE or Wh."
          ]
        },
        {
          "heading": "Usage",
          "paragraphs": [
            "Values omit units. Reading does not simulate circuits or load chunks."
          ]
        },
        {
          "heading": "Example single-field output",
          "code": "75"
        }
      ]
    },
    {
      "name": "Electric Pump",
      "group": "Electro Energetics",
      "description": "Voltage magnitude (V) and actual speed (RPM). Speed follows native electrical supply; AFN does not fake power or target speed.",
      "example": "32",
      "sections": [
        {
          "heading": "Readings",
          "paragraphs": [
            "Voltage magnitude (V) and actual speed (RPM). Speed follows native electrical supply; AFN does not fake power or target speed."
          ]
        },
        {
          "heading": "Usage",
          "paragraphs": [
            "Values omit units. Reading does not simulate circuits or load chunks."
          ]
        },
        {
          "heading": "Example single-field output",
          "code": "32"
        }
      ]
    },
    {
      "name": "High-voltage Switch / Fuse",
      "group": "Electro Energetics",
      "description": "The switch exposes the requested closed state and arcing as true/false. Closure is not immediate electrical connection: native movement/arcing still applies. Fuses expose rated current (A); reading does not repair a broken fuse.",
      "example": "true",
      "sections": [
        {
          "heading": "Readings",
          "paragraphs": [
            "The switch exposes the requested closed state and arcing as true/false. Closure is not immediate electrical connection: native movement/arcing still applies. Fuses expose rated current (A); reading does not repair a broken fuse."
          ]
        },
        {
          "heading": "Usage",
          "paragraphs": [
            "Values omit units. Reading does not simulate circuits or load chunks."
          ]
        },
        {
          "heading": "Example single-field output",
          "code": "true"
        }
      ]
    },
    {
      "name": "Alternator Brushes / Three-phase Alternator Brushes",
      "group": "Electro Energetics",
      "description": "actual speed (RPM) and the native measured voltage magnitude (V). Reuses published readings without scanning the generator structure.",
      "example": "230",
      "sections": [
        {
          "heading": "Readings",
          "paragraphs": [
            "actual speed (RPM) and the native measured voltage magnitude (V). Reuses published readings without scanning the generator structure."
          ]
        }
      ]
    },
    {
      "name": "All thrusters",
      "group": "Create Propulsion",
      "mod": "Create Propulsion: Simulated",
      "description": "Actual thrust: native PN thrust units. Throttle: effective drive input from 0 to 1. The solid-fuel model returns 0 or 1. Clear exhaust distance: unobstructed blocks in front of the nozzle.",
      "example": "0.6",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Actual thrust: native PN thrust units.",
            "Throttle: effective drive input from 0 to 1. The solid-fuel model returns 0 or 1.",
            "Clear exhaust distance: unobstructed blocks in front of the nozzle."
          ]
        }
      ]
    },
    {
      "name": "Thruster and Liquid Vector Thruster",
      "group": "Create Propulsion",
      "mod": "Create Propulsion: Simulated",
      "description": "Liquid fuel amount and liquid fuel capacity: current amount and capacity of the native tank, in mB.",
      "example": "1500",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Liquid fuel amount and liquid fuel capacity: current amount and capacity of the native tank, in mB."
          ]
        }
      ]
    },
    {
      "name": "Solid Fuel Thruster",
      "group": "Create Propulsion",
      "mod": "Create Propulsion: Simulated",
      "description": "Solid fuel count: number of fuel items. Remaining burn ticks: game ticks left on the current fuel.",
      "example": "80",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Solid fuel count: number of fuel items.",
            "Remaining burn ticks: game ticks left on the current fuel."
          ]
        }
      ]
    },
    {
      "name": "Ion Thruster and Vector Thruster",
      "group": "Create Propulsion",
      "mod": "Create Propulsion: Simulated",
      "description": "Stored energy and energy capacity: current energy and capacity in FE.",
      "example": "4000",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Stored energy and energy capacity: current energy and capacity in FE."
          ]
        }
      ]
    },
    {
      "name": "All three vector thrusters",
      "group": "Create Propulsion",
      "mod": "Create Propulsion: Simulated",
      "description": "Current vector: actual nozzle deflection [x,y]. Target vector: the [x,y] the nozzle is tracking. Both axes range from -1 to 1.",
      "example": "[0.4,-0.2]",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Current vector: actual nozzle deflection [x,y].",
            "Target vector: the [x,y] the nozzle is tracking. Both axes range from -1 to 1."
          ]
        }
      ]
    },
    {
      "name": "Redstone Transmission",
      "group": "Create Propulsion",
      "mod": "Create Propulsion: Simulated",
      "description": "Transmission mode: direct or incremental. Raw gear: 0–256. Direct mode maps the redstone input into this range.",
      "example": "incremental",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Transmission mode: direct or incremental.",
            "Raw gear: 0–256. Direct mode maps the redstone input into this range."
          ]
        }
      ]
    },
    {
      "name": "Tilt Adapter and Advanced Tilt Adapter",
      "group": "Create Propulsion",
      "mod": "Create Propulsion: Simulated",
      "description": "Current tilt angle and target tilt angle: current and desired mechanical angles, in degrees.",
      "example": "-15",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Current tilt angle and target tilt angle: current and desired mechanical angles, in degrees."
          ]
        }
      ]
    },
    {
      "name": "Stirling Engine",
      "group": "Create Propulsion",
      "mod": "Create Propulsion: Simulated",
      "description": "Actual RPM: current mechanical rotational speed. Engine enabled: true means operation is enabled. Actual speed depends on operating conditions.",
      "example": "64",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Actual RPM: current mechanical rotational speed.",
            "Engine enabled: true means operation is enabled. Actual speed depends on operating conditions."
          ]
        }
      ]
    },
    {
      "name": "Coral Generator",
      "group": "Create Propulsion",
      "mod": "Create Propulsion: Simulated",
      "description": "Coral fluid amount and capacity in mB. Stored energy and capacity in FE.",
      "example": "1200",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "Coral fluid amount and capacity in mB. Stored energy and capacity in FE."
          ]
        }
      ]
    },
    {
      "name": "Trade Counter",
      "group": "AFN",
      "anchor": "trade-counter-status",
      "description": "Attach the Mailbox to the counter and select Trade Counter Status under Auto Read. It returns one JSON object.",
      "example": "{\"open\":true,\"ready\":true,\"item\":\"minecraft:sea_lantern\",\"goal\":64,\"received\":16,\"remaining\":48,\"unit_price\":1.25,\"currency\":\"Harbour Mark\"}",
      "sections": [
        {
          "heading": "Readout reference",
          "paragraphs": [
            "open is the owner’s trading switch. ready reports whether a trade can go through with the current funds and storage. An open counter can still have ready set to false.",
            "item is the requested item ID. goal is the total quantity wanted, received is the number bought this round, and remaining equals goal minus received.",
            "unit_price is a JSON number giving the price per item. currency is the display name of the settlement currency. In this example the counter still needs 48 sea lanterns. Read 48 with ${$.remaining}."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"open\":true,\"ready\":true,\"item\":\"minecraft:sea_lantern\",\"goal\":64,\"received\":16,\"remaining\":48,\"unit_price\":1.25,\"currency\":\"Harbour Mark\"}"
        }
      ]
    },
    {
      "name": "Lectern",
      "group": "Vanilla",
      "anchor": "lectern-read",
      "description": "Current page, full text, page number, page count, title, author and book presence",
      "example": "{\"page_text\":\"A2\",\"book_text\":\"A1\\nA2\",\"page\":2,\"pages\":2,\"title\":\"AFN\",\"author\":\"Alex\",\"has_book\":true}",
      "sections": [
        {
          "heading": "Book on the lectern",
          "paragraphs": [
            "Attach a standard mailbox to a lectern and enable automatic reading. Turning a page updates page_text and page. book_text joins pages with line breaks and keeps blank pages.",
            "page starts at 1. pages is the total number of pages. title and author are empty until the book is signed.",
            "Removing the book sets has_book to false, resets both page numbers to 0 and clears all text. Select one field for its value or several fields for a JSON object."
          ],
          "code": "{\"page_text\":\"A2\",\"book_text\":\"A1\\nA2\",\"page\":2,\"pages\":2,\"title\":\"AFN\",\"author\":\"Alex\",\"has_book\":true}"
        },
        {
          "heading": "Extract the current page from multiple fields",
          "code": "${$.page_text}"
        }
      ]
    },
    {
      "name": "Book and Quill, Written Book (held)",
      "group": "Vanilla",
      "anchor": "book-read",
      "description": "Save your edits and hold the Book and Quill or written book in your main hand. Aim at a standard mailbox. When the crosshair becomes a pencil, middle-click to write the entire book to the channel.",
      "example": "{\"items\":[{\"item\":\"minecraft:iron_ingot\",\"count\":16}]}",
      "sections": [
        {
          "heading": "Write from your hand",
          "paragraphs": [
            "Turn off Auto Read first. You need write permission. Writing replaces the channel value and uses the existing activation rules. Blank or oversized input leaves the value unchanged."
          ]
        },
        {
          "heading": "Full text or current page",
          "paragraphs": [
            "Pages are separated by line breaks, including blank pages. To follow page turns, place the book on a lectern, attach the mailbox, enable Auto Read and select Current page text."
          ]
        },
        {
          "heading": "Schematicannon checklist",
          "paragraphs": [
            "Schematicannon checklists include only missing items and quantities. Set a default address on the receiving logistics mailbox before ordering. Complete builds, incomplete lists and oversized orders leave the channel unchanged."
          ],
          "code": "{\"items\":[{\"item\":\"minecraft:iron_ingot\",\"count\":16}]}"
        }
      ]
    },
    {
      "name": "Clipboard (held)",
      "group": "Create",
      "anchor": "clipboard-read",
      "description": "Hold the clipboard in your main hand and aim at a standard mailbox. When the crosshair becomes a pencil, middle-click to write. Right-click still copies settings and left-click pastes them. Placed clipboards do not support Auto Read.",
      "example": "{\"tasks\":[{\"text\":\"Load train\",\"checked\":false}]}",
      "sections": [
        {
          "heading": "Write from your hand",
          "paragraphs": [
            "Turn off Auto Read first. You need write permission. Writing replaces the channel value and uses the existing activation rules. Blank or oversized input leaves the value unchanged."
          ]
        },
        {
          "heading": "Tasks",
          "paragraphs": [
            "Tasks keep their original order. Each entry contains its text and a checked flag. A value of true means the task is checked."
          ],
          "code": "{\"tasks\":[{\"text\":\"Load train\",\"checked\":false}]}"
        },
        {
          "heading": "Logistics addresses",
          "paragraphs": [
            "An unchecked #North becomes North. Pick one address or all unique addresses. Mixed lists offer a single address or the full task list. Choosing all addresses gives the following format."
          ],
          "code": "{\"addresses\":[\"Warehouse 1\",\"Station\"]}"
        },
        {
          "heading": "Schematicannon checklist",
          "paragraphs": [
            "Schematicannon checklists include only missing items and quantities. Set a default address on the receiving logistics mailbox before ordering. Complete builds, incomplete lists and oversized orders leave the channel unchanged."
          ],
          "code": "{\"items\":[{\"item\":\"minecraft:iron_ingot\",\"count\":16}]}"
        }
      ]
    }
  ],
  "write": [
    {
      "name": "Nixie Tube",
      "group": "Create",
      "description": "Display a single column of text or numbers.",
      "example": "Speed 128 RPM",
      "sections": [
        {
          "heading": "Content",
          "paragraphs": [
            "Display plain text or numbers. Display Board segment markers such as [w=...] do not apply."
          ]
        },
        {
          "heading": "Example",
          "code": "Speed 128 RPM"
        }
      ]
    },
    {
      "name": "Display Board",
      "group": "Create",
      "description": "Supports multiple lines, per-line colors, glow, handwritten lines and segmented layouts. The board must be running normally. Width is measured in character cells; Chinese characters usually occupy two cells.",
      "example": "[green]Running normally\n[glow]Head to the dock\n{ [w=4,cycle=numeric] 03 | [w=12,right]Copper Ingot | [w=6] Left }",
      "sections": [
        {
          "heading": "Line and segment arguments",
          "paragraphs": [
            "Each line break starts a display line. A leading color marker such as [red] or [红色] sets that line’s dye color; [default] restores the default. [glow]/[noglow] toggle glow; [manual]/[auto] select handwritten/automatic mode. Omitted line markers preserve existing settings.",
            "{ segment | segment } splits one line into sections. A leading [w=N] sets a segment’s width to 1–128 character cells; omitted w uses its character count. Chinese characters usually occupy two cells. right right-aligns; wide uses wide character cells; gap adds trailing spacing; single treats the segment as one flap section.",
            "cycle selects the character wheel: alphabet (default), numeric (digits), pixel (pixel graphics), arrival_time (arrival times), fluid_units (fluid units), shortened_numbers (abbreviated numbers) or instant (instant text). [numeric] is also accepted as shorthand. Match the width and wheel to the displayed text."
          ],
          "code": "[green]{ [w=10,cycle=pixel] ██████▒▒▒▒ | [w=4,right] 60% }\n[red]Warning: bearing overheating\n[glow]Running\n{ [w=4,cycle=numeric] 03 | [w=12,right]Copper Ingot | [w=6] Left }"
        },
        {
          "heading": "Example",
          "code": "[green]Running normally\n[glow]Head to the dock\n{ [w=4,cycle=numeric] 03 | [w=12,right]Copper Ingot | [w=6] Left }"
        }
      ]
    },
    {
      "name": "Sign",
      "group": "Vanilla",
      "description": "Write four lines through the display target, with up to 15 characters per line.",
      "example": "Warehouse\nCopper Ingot\n128\nSufficient",
      "sections": [
        {
          "heading": "Content",
          "paragraphs": [
            "Line breaks produce up to four lines, each limited to 15 characters by the display target."
          ]
        },
        {
          "heading": "Example",
          "code": "Warehouse\nCopper Ingot\n128\nSufficient"
        }
      ]
    },
    {
      "name": "Lectern",
      "group": "Vanilla",
      "description": "Write content into book pages. The display target splits long text into pages.",
      "example": "Arrival notice\nNext: Factory",
      "sections": [
        {
          "heading": "Content",
          "paragraphs": [
            "Write text into book pages, preserving line breaks. The display target paginates long text; no page JSON field is needed."
          ]
        },
        {
          "heading": "Example",
          "code": "Arrival notice\nNext: Factory"
        }
      ]
    },
    {
      "name": "Display Link",
      "group": "Create",
      "description": "Relay content between a Mailbox and a display target. The link can also write content from other sources into a Mailbox.",
      "example": "Attach a Display Link to the Mailbox, then point it at a Nixie Tube or Display Board.",
      "sections": [
        {
          "heading": "Content",
          "paragraphs": [
            "The attached face selects the source; the pointed end selects the display target. Mailbox content is passed as text. The target still controls capacity, line count and operating conditions."
          ]
        },
        {
          "heading": "Example",
          "code": "Attach a Display Link to the Mailbox, then point it at a Nixie Tube or Display Board."
        }
      ]
    },
    {
      "name": "Dashboard",
      "group": "Create: Connected",
      "description": "Multiple editable pages, each displaying automatic output in a grid.",
      "example": "Stock 128",
      "mod": "Create: Connected",
      "sections": [
        {
          "heading": "Content",
          "paragraphs": [
            "Write text into the selected dashboard page. Configure pages and grid cells on the Dashboard itself; channel text is not page-configuration JSON."
          ]
        },
        {
          "heading": "Example",
          "code": "Stock 128"
        }
      ]
    },
    {
      "name": "Stock Ticker",
      "group": "Create",
      "description": "Set an explicit logistics network name: a new name creates a network, while an existing name joins that network. \"Unnamed Network\" in read output is only placeholder text and does not cause new networks to merge automatically.",
      "example": "{\"network\":\"Factory Main\"}",
      "fields": "network",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "network: explicit logistics-network name. An existing name joins that network; a new name creates one. This changes network membership, not only the displayed label."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"network\":\"Factory Main\"}"
        }
      ]
    },
    {
      "name": "Stock Link",
      "group": "Create",
      "description": "Move this Stock Link to the logistics network with the specified name. The same name identifies the same network. This changes the node logistics connections as well as its display label.",
      "example": "{\"network\":\"Factory Main\"}",
      "fields": "network",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "network: logistics-network name to join. Nodes with the same explicit name share that network."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"network\":\"Factory Main\"}"
        }
      ]
    },
    {
      "name": "Frogport",
      "group": "Create",
      "description": "address = delivery address (0-25 characters).",
      "example": "{\"address\":\"East Warehouse\"}",
      "fields": "address (0-25 characters)",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "address: delivery-address text, 0–25 characters. Empty text clears the configured address."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"address\":\"East Warehouse\"}"
        }
      ]
    },
    {
      "name": "Postbox (all colors)",
      "group": "Create",
      "description": "address = postbox address (0-25 characters).",
      "example": "{\"address\":\"East Warehouse\"}",
      "fields": "address (0-25 characters)",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "address: receiving-address text, 0–25 characters. Empty text clears the configured address."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"address\":\"East Warehouse\"}"
        }
      ]
    },
    {
      "name": "Packager",
      "group": "Create",
      "description": "Request packaging from an item list. Supports stock JSON, Maps and loose item names, such as {Apple:4}; names must identify an item uniquely. By default, insufficient stock rejects the entire order; allow_partial=true permits partial packaging. Up to 256 entries per request, 1-4096 per entry and 65536 in total.",
      "example": "{\"items\":[{\"id\":\"minecraft:apple\",\"count\":4}],\"address\":\"East Warehouse\",\"allow_partial\":false}",
      "fields": "items, address, allow_partial",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "items: item requests using id for a registry ID or name for a unique item name, plus integer count from 1 to 4096. Up to 256 entries and 65536 items per request. A stock map such as {Apple:4} also works.",
            "address: package destination, up to 25 characters. Omitted or empty text preserves the Packager’s sign- or computer-set address.",
            "allow_partial: true permits partial packaging; omitted or false requires the full order. Unknown or ambiguous items reject the request and do not execute the previous item list."
          ],
          "code": "{\"items\":[{\"id\":\"minecraft:apple\",\"count\":4}],\"address\":\"East Warehouse\",\"allow_partial\":false}"
        }
      ]
    },
    {
      "name": "Brass Funnel / Brass Belt Funnel",
      "group": "Create",
      "description": "amount = maximum quantity per operation (1-64, also limited by the filter slot maximum). mode defines the behavior: at_most = take/deposit up to this amount, even if fewer are available; exact = require exactly this amount, otherwise do nothing. JSON also accepts mode indices 0/1.",
      "example": "{\"amount\":16,\"mode\":\"exact\"}",
      "fields": "amount (1–64), mode (at_most / exact)",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "amount: item quantity per transfer, 1–64, further limited by the device/filter maximum.",
            "mode: at_most (0) transfers up to amount; exact (1) waits until exactly amount can be transferred. Omitted fields retain their settings."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"amount\":16,\"mode\":\"exact\"}"
        }
      ]
    },
    {
      "name": "Brass Tunnel",
      "group": "Create",
      "description": "mode = item distribution mode: split = split evenly, forced_split = forced even split, round_robin = round robin, forced_round_robin = forced round robin, prefer_nearest = prefer nearest, randomize = random, synchronize = synchronize. JSON accepts 0-6.",
      "example": "{\"mode\":\"round_robin\"}",
      "fields": "mode",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "mode: distribution policy; split (0) divides evenly, forced_split (1) waits for an even split, round_robin (2) visits outputs in order, forced_round_robin (3) waits for each output, prefer_nearest (4) prefers the nearest output, randomize (5) chooses randomly, and synchronize (6) synchronizes outputs."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"mode\":\"round_robin\"}"
        }
      ]
    },
    {
      "name": "Weighted Ejector",
      "group": "Create",
      "description": "Change the launch target or operation quantity; each pulse can write only one of them. The target must lie on a single horizontal axis through the ejector and satisfy Create maximum launch distance and height limits. Send {\"stack_size\":8} separately to set stack_size.",
      "example": "{\"target_pos\":[120,64,-30]}",
      "fields": "target_pos (world coordinates) or stack_size (0-64)",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "target_pos: [x,y,z] in absolute world block coordinates. The target must share a horizontal axis with the ejector and satisfy Create’s launch limits.",
            "stack_size: 0–64 items required per automatic launch; 0 is Create’s * setting and allows any nonempty quantity. Send either target_pos or stack_size in one command, rather than both."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"target_pos\":[120,64,-30]}"
        }
      ]
    },
    {
      "name": "Rotation Speed Controller",
      "group": "Create",
      "description": "speed = target rotation speed: positive follows the facing direction, negative reverses it, with magnitude 0-256; 0 stops rotation.",
      "example": "{\"speed\":128}",
      "fields": "speed (−256–256)",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "speed: signed target speed in RPM, −256–256; the sign selects direction and 0 requests a stop. Actual operation still requires power."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"speed\":128}"
        }
      ]
    },
    {
      "name": "Creative Motor",
      "group": "Create",
      "description": "speed = generated rotation speed: positive outputs in the facing direction, negative reverses it, with magnitude 0-256; 0 stops rotation. Reversing at a speed no greater than the current network speed is rejected (unsafe_direction).",
      "example": "{\"speed\":64}",
      "fields": "speed (−256–256)",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "speed: signed generated speed in RPM, −256–256; the sign selects direction and 0 stops output. Native network safety checks still apply when reversing."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"speed\":64}"
        }
      ]
    },
    {
      "name": "Steam Engine",
      "group": "Create",
      "description": "direction = rotation direction: clockwise (cw) or counter_clockwise (ccw). JSON accepts 0/1.",
      "example": "{\"direction\":\"clockwise\"}",
      "fields": "direction",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "direction: clockwise (cw, 0) or counter_clockwise (ccw, 1), using the device’s own rotation-direction convention."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"direction\":\"clockwise\"}"
        }
      ]
    },
    {
      "name": "Windmill Bearing",
      "group": "Create",
      "description": "rotation_direction = windmill rotation direction: clockwise (cw/forward) or counter_clockwise (ccw/reverse). JSON accepts 0/1.",
      "example": "{\"rotation_direction\":\"counter_clockwise\"}",
      "fields": "rotation_direction",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "rotation_direction: clockwise (cw/forward, 0) or counter_clockwise (ccw/reverse, 1). This configures direction and does not assemble the windmill."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"rotation_direction\":\"counter_clockwise\"}"
        }
      ]
    },
    {
      "name": "Mechanical Bearing",
      "group": "Create",
      "description": "movement_mode = how the contraption is handled when it stops: rotate_place = always disassemble, rotate_place_returned = disassemble only near the starting angle, rotate_never_place = disassemble only when destroyed. JSON accepts 0/1/2.",
      "example": "{\"movement_mode\":\"rotate_place_returned\"}",
      "fields": "movement_mode",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "movement_mode: rotate_place (0) disassembles when stopped; rotate_place_returned (1) disassembles only at the starting angle; rotate_never_place (2) disassembles only when destroyed."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"movement_mode\":\"rotate_place_returned\"}"
        }
      ]
    },
    {
      "name": "Clockwork Bearing",
      "group": "Create",
      "description": "mode = clock mode: hour_first = hour hand first, minute_first = minute hand first, hour_first_24 = 24-hour hand. JSON accepts 0/1/2.",
      "example": "{\"mode\":\"hour_first_24\"}",
      "fields": "mode",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "mode: hour_first (0) prioritizes the hour hand, minute_first (1) prioritizes the minute hand, and hour_first_24 (2) uses a 24-hour hand."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"mode\":\"hour_first_24\"}"
        }
      ]
    },
    {
      "name": "Mechanical Arm",
      "group": "Create",
      "description": "Change pickup/deposit positions and selection order dynamically. Submitting fields for one side replaces that side targets; an empty list clears them. Changes made while carrying an item are queued and applied when the arm is empty.",
      "example": "{\"take_positions\":[[1,0,0]],\"deposit_positions_absolute\":[[120,64,-30]]}",
      "fields": "mode, take_positions, deposit_positions, take_positions_absolute, deposit_positions_absolute",
      "sections": [
        {
          "heading": "Coordinates and target rules",
          "paragraphs": [
            "take_positions and deposit_positions use coordinates relative to the Mechanical Arm. Fields ending in _absolute use absolute world coordinates. Each side supports up to 64 targets. Targets must be within the arm range, in loaded chunks and accessible to Create pickup/deposit operations. mode supports round_robin, forced_round_robin and prefer_first."
          ],
          "code": "{\"take_positions\":[[1,0,0]],\"deposit_positions_absolute\":[[120,64,-30]]}"
        },
        {
          "heading": "Example: deposit at map coordinates",
          "paragraphs": [
            "The Map Terminal sends x,y,z; a Mailbox receives them and automatically outputs to the Mechanical Arm. This syntax changes only the deposit position and preserves the pickup positions."
          ],
          "code": "{\"deposit_positions_absolute\":[[${$[0]},${$[1]},${$[2]}]]}"
        },
        {
          "heading": "Field reference",
          "paragraphs": [
            "mode: round_robin visits available points in order; forced_round_robin waits for the next point; prefer_first prefers the first available point.",
            "take_positions: list of pickup [x,y,z] offsets relative to the arm block.",
            "deposit_positions: list of deposit [x,y,z] offsets relative to the arm block.",
            "take_positions_absolute: pickup positions in absolute world block coordinates, converted to arm-relative positions when saved.",
            "deposit_positions_absolute: deposit positions in absolute world block coordinates, converted when saved. Provide only one coordinate form for each side.",
            "Each supplied position list replaces that side only; [] clears it. Each side allows at most 64 accessible, loaded targets inside native arm range. Omitted fields retain their settings."
          ]
        }
      ]
    },
    {
      "name": "Deployer",
      "group": "Create",
      "description": "mode selects how the Deployer works. use or 0 simulates right-clicking, and punch or 1 simulates left-clicking. filter sets the native filter slot. It accepts a registry ID, a short registry path, or a unique localized item name such as Apple. An empty string or minecraft:air clears the slot.",
      "example": "use",
      "sections": [
        {
          "heading": "Parameters",
          "paragraphs": [
            "mode selects how the Deployer works. use or 0 simulates right-clicking, and punch or 1 simulates left-clicking.",
            "filter sets the native filter slot. It accepts a registry ID, a short registry path, or a unique localized item name such as Apple. An empty string or minecraft:air clears the slot.",
            "Supply only the fields you want to change. Provide the actual items the Deployer will use separately."
          ]
        },
        {
          "heading": "Examples",
          "code": "use\nfilter=apple\n{\"mode\":\"use\",\"filter\":\"minecraft:apple\"}\n{\"filter\":\"\"}"
        }
      ]
    },
    {
      "name": "Mechanical Saw",
      "group": "Create",
      "description": "Filter cutting recipes by their result item. Accepts a full registry ID, a short path or a unique localized name, rather than a recipe ID. Input and recipe conditions must still be met. minecraft:air clears the filter.",
      "example": "{\"result\":\"Oak Planks\"}",
      "fields": "result",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "result: the output item used to select cutting recipes. Use an item registry ID, a unique path, or a unique localized item name. It is an item, not a recipe ID; minecraft:air clears the filter."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"result\":\"Oak Planks\"}"
        }
      ]
    },
    {
      "name": "Basin",
      "group": "Create",
      "description": "Filter Basin recipes by result item, including recipes used by processing equipment above it. Accepts a registry ID, path or unique item name. Ingredients, fluids, heat and other conditions must still be met. Fluid-only recipes can be filtered with the corresponding filled container recognized by Create. minecraft:air clears the filter.",
      "example": "{\"result\":\"create:brass_ingot\"}",
      "fields": "result",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "result: the desired result item used by the Basin recipe filter. Use an item registry ID, path, or unique item name; minecraft:air clears the filter. Ingredients, fluid and heat requirements are still enforced."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"result\":\"create:brass_ingot\"}"
        }
      ]
    },
    {
      "name": "Sticky Mechanical Piston",
      "group": "Create",
      "description": "movement_mode = how the contraption is handled when it stops: move_place = always disassemble, move_place_returned = disassemble only at the starting position, move_never_place = disassemble only when destroyed. JSON accepts 0/1/2.",
      "example": "{\"movement_mode\":\"move_place_returned\"}",
      "fields": "movement_mode",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "movement_mode: move_place (0) disassembles whenever stopped; move_place_returned (1) disassembles only at its starting position; move_never_place (2) disassembles only when destroyed."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"movement_mode\":\"move_place_returned\"}"
        }
      ]
    },
    {
      "name": "Cart Assembler",
      "group": "Create",
      "description": "movement_mode = minecart movement mode: rotate = always face the travel direction, rotate_paused = pause the machine while the cart turns, rotation_locked = lock rotation. JSON accepts 0/1/2.",
      "example": "{\"movement_mode\":\"rotation_locked\"}",
      "fields": "movement_mode",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "movement_mode: rotate (0) follows the cart’s travel direction; rotate_paused (1) pauses while turning; rotation_locked (2) prevents rotation."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"movement_mode\":\"rotation_locked\"}"
        }
      ]
    },
    {
      "name": "Mechanical Roller",
      "group": "Create",
      "description": "mode selects tunnel_pave, straight_fill or wide_fill. material uses the registry ID of a placeable full block. An empty string or minecraft:air clears the material filter. Actual paving still requires materials in the contraption inventory; invalid blocks are rejected.",
      "example": "{\"mode\":\"wide_fill\",\"material\":\"minecraft:gravel\"}",
      "fields": "mode, material",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "mode: tunnel_pave (0) clears blocks and paves; straight_fill (1) fills vertically below; wide_fill (2) fills below along the slope.",
            "material: registry ID of a valid placeable full block used for paving. Empty text or minecraft:air clears the filter; actual materials must still be carried in the contraption. Omitted fields keep their current settings."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"mode\":\"wide_fill\",\"material\":\"minecraft:gravel\"}"
        }
      ]
    },
    {
      "name": "Brass Diode",
      "group": "Create",
      "description": "delay = relay delay (2-72000 ticks). Shared by the Adjustable Repeater, Pulse Extender and Pulse Repeater.",
      "example": "{\"delay\":100}",
      "fields": "delay (2–72000 tick)",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "delay: native relay/extension/repetition delay in game ticks, 2–72000. At normal tick rate, 20 ticks equal one second."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"delay\":100}"
        }
      ]
    },
    {
      "name": "Valve Handle",
      "group": "Create",
      "description": "angle = valve handle rotation angle (-180 to 180 degrees).",
      "example": "{\"angle\":90}",
      "fields": "angle (−180–180°)",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "angle: rotation command in degrees, −180–180; a signed value selects the direction."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"angle\":90}"
        }
      ]
    },
    {
      "name": "Sequenced Gearshift",
      "group": "Create",
      "description": "Replace the program using newline- or semicolon-separated shorthand, or steps JSON. Commands: rotate, drive, delay, await, stop; directions: forward/back/fast_forward/fast_back. Up to five steps, including an appended stop. Rotation: 1–360 degrees; drive: 1–128 blocks; delay: 1–600 ticks. Writing stops the old program; use a separate redstone pulse to start.",
      "example": "rotate 90 forward; delay 20; stop",
      "fields": "steps",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "steps: a complete instruction string or object array. Writing replaces and stops the previous program; start it with a separate redstone pulse. At most five steps, including any automatically appended stop.",
            "steps[].instruction: rotate turns through an angle; drive moves a distance; delay waits for time; await waits for redstone; stop ends the program.",
            "steps[].value: rotate uses 1–360 degrees (default 90), drive 1–128 blocks (default 5), delay 1–600 ticks (default 10). await/stop omit value.",
            "steps[].direction: forward, back, fast_forward or fast_back; defaults to forward. Only rotate/drive take a direction."
          ],
          "code": "{\"steps\":[{\"instruction\":\"rotate\",\"value\":90,\"direction\":\"forward\"},{\"instruction\":\"delay\",\"value\":20},{\"instruction\":\"stop\"}]}"
        },
        {
          "heading": "Example",
          "code": "rotate 90 forward; delay 20; stop"
        }
      ]
    },
    {
      "name": "Nameplate (all colors)",
      "group": "Aeronautics",
      "description": "name = nameplate text (shared by all nameplate colors, up to 32 characters, including newlines); text_color = text color (English color name or index 0-15); glow = whether it glows (true/false).",
      "example": "{\"name\":\"East Warehouse\",\"text_color\":\"yellow\",\"glow\":true}",
      "fields": "name, text_color, glow",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "name: displayed text, up to 32 characters, with newlines supported.",
            "text_color: native text-color name or index 0–15, such as yellow; arbitrary RGB values are not supported.",
            "glow: true enables glowing text; false disables it. Omitted fields retain their settings."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"name\":\"East Warehouse\",\"text_color\":\"yellow\",\"glow\":true}"
        }
      ]
    },
    {
      "name": "Portable Engine",
      "group": "Aeronautics",
      "description": "rotation_direction = output direction: clockwise (cw/forward) or counter_clockwise (ccw/reverse). JSON accepts 0/1.",
      "example": "{\"rotation_direction\":\"clockwise\"}",
      "fields": "rotation_direction",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "rotation_direction: clockwise (cw/forward, 0) or counter_clockwise (ccw/reverse, 1)."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"rotation_direction\":\"clockwise\"}"
        }
      ]
    },
    {
      "name": "Gimbal Sensor",
      "group": "Aeronautics",
      "description": "axis = gimbal set angle (-90 to 90 degrees).",
      "example": "{\"axis\":30}",
      "fields": "axis (−90–90°)",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "axis: the gimbal’s configured target angle in degrees, −90–90."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"axis\":30}"
        }
      ]
    },
    {
      "name": "Optical Sensor",
      "group": "Aeronautics",
      "description": "range = optical sensor detection range (1-4096).",
      "example": "{\"range\":128}",
      "fields": "range (1–4096)",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "range: maximum optical detection distance in blocks, 1–4096."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"range\":128}"
        }
      ]
    },
    {
      "name": "Laser Pointer",
      "group": "Aeronautics",
      "description": "max_range = maximum laser range in blocks, from 1 to the server limit.",
      "example": "{\"max_range\":64}",
      "fields": "max_range (1 to the server limit)",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "max_range: maximum laser distance in blocks, from 1 to the server/device limit."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"max_range\":64}"
        }
      ]
    },
    {
      "name": "Speed Sensor",
      "group": "Aeronautics",
      "description": "max_speed = speed sensor measurement range (1-50).",
      "example": "{\"max_speed\":20}",
      "fields": "max_speed (1–50)",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "max_speed: native maximum speed measurement setting, 1–50. It sets the sensor range rather than forcing the structure to that speed."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"max_speed\":20}"
        }
      ]
    },
    {
      "name": "Steering Wheel",
      "group": "Aeronautics",
      "description": "max_angle = maximum steering wheel angle (1-360 degrees).",
      "example": "{\"max_angle\":90}",
      "fields": "max_angle (1–360°)",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "max_angle: maximum permitted steering rotation in degrees, 1–360."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"max_angle\":90}"
        }
      ]
    },
    {
      "name": "Torsion Spring",
      "group": "Aeronautics",
      "description": "max_angle = maximum torsion spring travel angle (1-360 degrees).",
      "example": "{\"max_angle\":180}",
      "fields": "max_angle (1–360°)",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "max_angle: maximum permitted spring travel in degrees, 1–360."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"max_angle\":180}"
        }
      ]
    },
    {
      "name": "Rotary Bearing",
      "group": "Aeronautics",
      "description": "locking = locking mode: locked_always = always locked, locked_default = locked by default, unlocked_default = unlocked by default, unlocked_always = always unlocked. JSON accepts 0-3.",
      "example": "{\"locking\":\"locked_default\"}",
      "fields": "locking",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "locking: locked_always (0), locked_default (1), unlocked_default (2), or unlocked_always (3). The default variants preserve the native redstone-controlled locking behavior."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"locking\":\"locked_default\"}"
        }
      ]
    },
    {
      "name": "Redstone Accumulator",
      "group": "Aeronautics",
      "description": "delay = accumulation delay (2-72000 ticks).",
      "example": "{\"delay\":20}",
      "fields": "delay (2–72000 tick)",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "delay: accumulation delay in game ticks, 2–72000; 20 ticks equal one second at normal tick rate."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"delay\":20}"
        }
      ]
    },
    {
      "name": "Redstone Inductor",
      "group": "Aeronautics",
      "description": "delay = inductance delay (0-72000 ticks).",
      "example": "{\"delay\":20}",
      "fields": "delay (0–72000 tick)",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "delay: induction delay in game ticks, 0–72000."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"delay\":20}"
        }
      ]
    },
    {
      "name": "Propeller Bearing",
      "group": "Aeronautics",
      "description": "thrust_direction = thrust direction: right_handed (rh) or left_handed (lh). JSON accepts 0/1.",
      "example": "{\"thrust_direction\":\"right_handed\"}",
      "fields": "thrust_direction",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "thrust_direction: right_handed (rh, 0) or left_handed (lh, 1), using the native handedness setting. It does not provide rotational power."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"thrust_direction\":\"right_handed\"}"
        }
      ]
    },
    {
      "name": "Gyroscopic Propeller Bearing",
      "group": "Aeronautics",
      "description": "thrust_direction = thrust direction: right_handed (rh) or left_handed (lh). JSON accepts 0/1.",
      "example": "{\"thrust_direction\":\"left_handed\"}",
      "fields": "thrust_direction",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "thrust_direction: right_handed (rh, 0) or left_handed (lh, 1). Tilt and powered state remain under the device’s native controls."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"thrust_direction\":\"left_handed\"}"
        }
      ]
    },
    {
      "name": "Hot Air Burner",
      "group": "Aeronautics",
      "description": "hot_air_amount = hot air production, from 5 to the server limit (default 500). Higher values provide more lift.",
      "example": "{\"hot_air_amount\":100}",
      "fields": "hot_air_amount (5 to the server limit)",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "hot_air_amount: configured hot-air production amount, from 5 to the device/server maximum. It changes the native production setting, not an inventory quantity."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"hot_air_amount\":100}"
        }
      ]
    },
    {
      "name": "Steam Vent",
      "group": "Aeronautics",
      "description": "steam_amount = maximum steam discharge, from 0 to the server limit (device-specific default).",
      "example": "{\"steam_amount\":100}",
      "fields": "steam_amount (subject to the server limit)",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "steam_amount: native maximum steam-discharge amount; 0 stops discharge. The device/server limits are enforced."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"steam_amount\":100}"
        }
      ]
    },
    {
      "name": "Wheel Mount",
      "group": "Aeronautics",
      "description": "suspension_strength = suspension/shock absorption strength on the top face (5-180).",
      "example": "{\"suspension_strength\":30}",
      "fields": "suspension_strength (5–180)",
      "mod": "Create: Aeronautics",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "suspension_strength: native suspension-strength setting for the top mounting face, 5–180."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"suspension_strength\":30}"
        }
      ]
    },
    {
      "name": "Cannon Mount",
      "group": "Create Big Cannons",
      "description": "The ordinary Cannon Mount supports remote angles, direct world-coordinate aiming and queued firing. Point Mailbox automatic output at the mount or configure a Hidden Channel Terminal on it. An active source approaches and holds the target using the effective RPM of the bottom yaw input and side pitch input independently.",
      "example": "{\"yaw\":120.5,\"pitch\":30,\"fire_count\":1}",
      "fields": "yaw (decimal local heading −360–360 degrees), pitch (decimal elevation −90–90 degrees), target (integer world [x,y,z], overrides angles), fire_count (0–64 shots)",
      "mod": "Create Big Cannons",
      "anchor": "cannon-mount",
      "sections": [
        {
          "heading": "Wiring and first test",
          "paragraphs": [
            "Assemble the cannon using CBC's native procedure first and power the bottom yaw input and side pitch input. The whole command is rejected if any axis that must turn has no effective RPM. With a Mailbox, point automatic output at the mount and receive a matching-frequency signal from the sender. With a Hidden Channel Terminal, configure it on a face of the mount.",
            "Send the example below and keep the signal active. The mount turns to local yaw 90 degrees and elevation 20 degrees. This tests aiming without firing; add fire_count when firing is required. AFN does not assemble the cannon or supply ammunition."
          ],
          "code": "{\"yaw\":90,\"pitch\":20}"
        },
        {
          "heading": "Field reference",
          "paragraphs": [
            "yaw: local heading, accepting decimal values from −360 to 360 degrees and normalized to one turn. 0 degrees south, 90 west, 180 north and 270 east. Unlike the Fixed Cannon Mount ±45-degree offset, this is a full heading in the mount structure coordinate frame.",
            "pitch: decimal elevation from −90 to 90 degrees; positive raises the barrel. The current cannon type and mounting orientation impose additional native limits. A request outside the actual firing arc is rejected as a whole.",
            "target: absolute integer world coordinates [x,y,z], overriding yaw and pitch in the same message. This computes direct aim without movement prediction, drag or drop compensation. Use Radar Automatic Pitch Controller when ballistic compensation is needed.",
            "fire_count: shots to append, integer 0–64. An omitted field or 0 adds none. The count decreases only after native firing succeeds; normal assembly, ammunition and cooldown conditions apply."
          ]
        },
        {
          "heading": "Shorthand and angle settings",
          "paragraphs": [
            "Use yaw,pitch,shots: 120.5 changes yaw; 120.5,30 changes both angles; 120.5,30,1 turns and fires once. Empty positions preserve angles: 120.5,,1 or ,30,1; ,,1 fires once at the current angles. Complete and partial JSON are accepted."
          ],
          "code": "{\"yaw\":120.5,\"pitch\":30,\"fire_count\":1}"
        },
        {
          "heading": "Partial JSON: change pitch only",
          "paragraphs": [
            "Omitted angles keep their current values. This example keeps yaw and changes elevation to 20 degrees. Because it adds no shots, it also cancels unfinished AFN firing requests."
          ],
          "code": "{\"pitch\":20}"
        },
        {
          "heading": "Partial JSON: fire at the current angles",
          "paragraphs": [
            "This example appends one shot without changing angles; ,,1 is the shorthand. An unchanged command on a continuously active signal is not appended every tick. Reactivating after release or receiving changed command content executes it again. Releasing the signal also cancels unfinished requests."
          ],
          "code": "{\"fire_count\":1}"
        },
        {
          "heading": "Aim at world coordinates",
          "paragraphs": [
            "The target is transformed using the current mount and Sable structure pose. Firing waits until aimed and follows native readiness rules. Omit fire_count to turn only. This route needs no Radar dependency and does not use Radar ballistic calculations."
          ],
          "code": "{\"target\":[100,64,200],\"fire_count\":1}"
        },
        {
          "heading": "Activation and control release",
          "paragraphs": [
            "Requires an assembled, controllable cannon. While the source is active, AFN approaches the target using each axis effective RPM magnitude and holds on arrival, taking priority over external angle writes without modifying the kinetic network. Each tick turns at most RPM × 0.0375 degrees. Power loss or overstress pauses that axis; restoring power resumes it.",
            "Source inactivity, unloading, disassembly or cannon replacement releases control and cancels pending AFN shots for this ordinary mount. Changing angles or target without appending shots also cancels them. Sending only {\"fire_count\":0} does not cancel the queue."
          ]
        },
        {
          "heading": "Native limits and cannon types",
          "paragraphs": [
            "Default big cannon pitch limits are −30 to 60 degrees normally and −90 to 15 upside-down. Autocannons use −45 to 90 normally and −90 to 30 upside-down. Data packs can change these; the actual current cannon limits apply.",
            "Big cannons and autocannons without operating handles retain native loading and cooldown rules. Handle autocannons cannot be directly controlled this way. Drop Mortars use a separate loading-triggered firing mechanism outside fire_count control."
          ]
        },
        {
          "heading": "Firing queue",
          "paragraphs": [
            "Requests execute in order, one shot at a time. At most 64 pending shots per mount and 256 pending mounts per server; requests expire after 1200 ticks (normally 60 seconds). Missing ammunition causes waiting. Native ammunition and cooldown checks are not bypassed; do not repeatedly append the same request every tick."
          ]
        },
        {
          "heading": "Read the current state",
          "paragraphs": [
            "Connect a separate Mailbox to the mount and enable automatic reading. Select Cannon Mount yaw, Cannon Mount pitch and Cannon Mount assembled. The first two report actual local angles; assembled is true or false. Configure the reading Mailbox separately from the controlling Mailbox.",
            "Yaw readings are normalized to 0–360 degrees: an input of −90 degrees reads back as 270 degrees, the same direction. An assembled reading of true only confirms assembly; it does not confirm ammunition, cooldown readiness or permission for AFN control."
          ]
        },
        {
          "heading": "Example: select a target with a Map Terminal",
          "paragraphs": [
            "The Map Terminal sends world coordinates x,y,z. A Mailbox on the same frequency receives them; its output syntax builds the target and shot count for the ordinary Cannon Mount. round converts fractional coordinates to integers. Keep the source active to hold angles and execute pending shots."
          ],
          "code": "{\"target\":[${round($[0],0)},${round($[1],0)},${round($[2],0)}],\"fire_count\":1}",
          "after": [
            "Each actual output of this request appends one shot. Remove fire_count to track the target direction only."
          ]
        }
      ]
    },
    {
      "name": "Fixed Cannon Mount",
      "group": "Create Big Cannons",
      "description": "Point a Mailbox automatic output at a Fixed Cannon Mount, or configure a Hidden Channel Terminal on the mount, to adjust angles, aim and fire remotely. Automatic aiming and firing require the cannon to be assembled and running.",
      "example": "{\"target\":[100,64,200],\"fire_count\":3}",
      "fields": "yaw (-45 to 45 degrees), pitch (-45 to 45 degrees), fire_count (0-64 shots), target (integer world coordinates [x,y,z], overrides yaw/pitch)",
      "mod": "Create Big Cannons",
      "anchor": "fixed-cannon-mount",
      "sections": [
        {
          "heading": "Set angles and shot count directly",
          "paragraphs": [
            "Shorthand uses \"yaw,pitch,shot count\": 20 changes only yaw; 20,-10 changes both angles; 20,-10,3 turns then fires three shots. Empty positions preserve the current angle, as in 20,,3 or ,-10,3; ,,3 fires three shots at the current angles. JSON accepts all fields or a subset."
          ],
          "code": "{\"yaw\":20,\"pitch\":-10,\"fire_count\":3}"
        },
        {
          "heading": "Aim automatically at world coordinates",
          "code": "{\"target\":[100,64,200],\"fire_count\":3}",
          "paragraphs": [
            "target is an absolute integer world coordinate [x,y,z]. When present, yaw and pitch are ignored. The system calculates the straight-line direction from the cannon to the target, turns and then fires. Omitting fire_count only turns the cannon.",
            "Sable contraptions transform world coordinates using their current attitude and recalculate the target direction before firing. Angles are rounded to the mount one-degree precision. Requests outside its angle range do nothing; gravity and other ballistic deviations are not compensated."
          ]
        },
        {
          "heading": "Firing queue",
          "paragraphs": [
            "Requests execute in order, with up to 64 pending shots per cannon, respecting native cooldown and ammunition requirements. Missing ammunition causes waiting; requests remain for up to 1200 ticks (normally 60 seconds). Changing only angles or the target without adding shots cancels pending requests; sending only {\"fire_count\":0} does not cancel them. Existing redstone firing control remains independent."
          ]
        },
        {
          "heading": "Example: select a cannon target with a Map Terminal",
          "paragraphs": [
            "The Map Terminal sends world coordinates x,y,z. A Mailbox on the same frequency receives them; its channel output syntax builds the target and shot count and automatically outputs to an assembled Fixed Cannon Mount. This example uses round to convert potentially fractional coordinates to integers."
          ],
          "code": "{\"target\":[${round($[0],0)},${round($[1],0)},${round($[2],0)}],\"fire_count\":1}",
          "after": [
            "Each reception and output of this content adds one request to aim and then fire. Remove fire_count to adjust direction only."
          ]
        },
        {
          "heading": "Field reference",
          "paragraphs": [
            "yaw: mount-relative yaw setting in degrees, −45–45.",
            "pitch: mount-relative pitch setting in degrees, −45–45; neither angle is a universal world heading.",
            "target: integer absolute world coordinates [x,y,z]. When present, the native mount orientation is aimed toward this position and overrides yaw/pitch. This direct mount path does not provide Radar ballistic compensation.",
            "fire_count: 0–64 shots to append; 0 alone does not add or cancel shots. Changing angles or target without adding shots cancels pending requests. Ammunition and native readiness checks still apply. Omitted angles remain unchanged."
          ]
        }
      ]
    },
    {
      "name": "Electric Motor",
      "group": "Create Crafts & Additions",
      "description": "Set the target speed and direction remotely. The range follows the motor configuration, defaulting to −256–256 RPM. Power supply and redstone shutoff remain controlled by the motor itself.",
      "example": "{\"speed\":64,\"direction\":\"reverse\"}",
      "fields": "speed (integer RPM), direction (forward / reverse)",
      "mod": "Create Crafts & Additions",
      "sections": [
        {
          "heading": "Shorthand",
          "paragraphs": [
            "Send an integer directly: 64 runs forward, -64 reverses, and 0 stops. The pair 64,1 also selects reverse rotation."
          ],
          "code": "-64"
        },
        {
          "heading": "Set speed and direction together",
          "paragraphs": [
            "speed is signed RPM. When direction is supplied, it determines direction and speed supplies only the magnitude. forward corresponds to 0; reverse corresponds to 1. cw/ccw and the Chinese aliases are also accepted, relative to the motor's own direction setting."
          ],
          "code": "{\"speed\":64,\"direction\":\"reverse\"}"
        },
        {
          "heading": "Change one field",
          "paragraphs": [
            "JSON may contain speed or direction alone. Changing only direction preserves the current speed magnitude; this example reverses it."
          ],
          "code": "{\"direction\":\"reverse\"}"
        },
        {
          "heading": "Field reference",
          "paragraphs": [
            "speed: integer target RPM. Its magnitude is constrained by the server-configured motor limit; 0 stops.",
            "direction: forward/reverse, or 0/1. With direction omitted, speed’s sign selects direction; with it supplied, direction explicitly selects the sign. The motor still requires energy."
          ]
        }
      ]
    },
    {
      "name": "Diesel Engine",
      "group": "Diesel Generators",
      "description": "Change this engine’s direction without setting RPM. Fuel and redstone shutdown rules still apply.",
      "example": "{\"direction\":\"counter_clockwise\"}",
      "fields": "direction (clockwise / counter_clockwise, 0 / 1)",
      "mod": "Create Diesel Generators",
      "sections": [
        {
          "heading": "Direction",
          "paragraphs": [
            "Bare values accept 0/1, clockwise/counter_clockwise or cw/ccw. 0=clockwise and 1=counter_clockwise, relative to the device itself."
          ],
          "code": "1"
        },
        {
          "heading": "Field reference",
          "paragraphs": [
            "direction: clockwise (cw, 0) or counter_clockwise (ccw, 1). This changes the engine’s native direction setting; it does not add fuel or force production."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"direction\":\"counter_clockwise\"}"
        }
      ]
    },
    {
      "name": "Modular Diesel Engine",
      "group": "Diesel Generators",
      "description": "Attach to any member to change the whole group’s direction. Original structure and shutdown conditions still apply.",
      "example": "{\"direction\":\"counter_clockwise\"}",
      "fields": "direction (clockwise / counter_clockwise, 0 / 1)",
      "mod": "Create Diesel Generators",
      "sections": [
        {
          "heading": "Direction",
          "paragraphs": [
            "Bare values accept 0/1, clockwise/counter_clockwise or cw/ccw. 0=clockwise and 1=counter_clockwise, relative to the device itself."
          ],
          "code": "1"
        },
        {
          "heading": "Field reference",
          "paragraphs": [
            "direction: clockwise (cw, 0) or counter_clockwise (ccw, 1), applied consistently to the loaded engine group."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"direction\":\"counter_clockwise\"}"
        }
      ]
    },
    {
      "name": "Huge Diesel Engine",
      "group": "Diesel Generators",
      "description": "Change connected engines on the same Powered Engine Shaft. Correct assembly and fuel are still required.",
      "example": "{\"direction\":\"counter_clockwise\"}",
      "fields": "direction (clockwise / counter_clockwise, 0 / 1)",
      "mod": "Create Diesel Generators",
      "sections": [
        {
          "heading": "Direction",
          "paragraphs": [
            "Bare values accept 0/1, clockwise/counter_clockwise or cw/ccw. 0=clockwise and 1=counter_clockwise, relative to the device itself."
          ],
          "code": "1"
        },
        {
          "heading": "Field reference",
          "paragraphs": [
            "direction: clockwise (cw, 0) or counter_clockwise (ccw, 1), using the shared native engine-shaft direction."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"direction\":\"counter_clockwise\"}"
        }
      ]
    },
    {
      "name": "Powered Engine Shaft",
      "group": "Diesel Generators",
      "description": "Configure connected Huge Diesel Engines through their shaft. An empty shaft has no engine to configure.",
      "example": "{\"direction\":\"counter_clockwise\"}",
      "fields": "direction (clockwise / counter_clockwise, 0 / 1)",
      "mod": "Create Diesel Generators",
      "sections": [
        {
          "heading": "Direction",
          "paragraphs": [
            "Bare values accept 0/1, clockwise/counter_clockwise or cw/ccw. 0=clockwise and 1=counter_clockwise, relative to the device itself."
          ],
          "code": "1"
        },
        {
          "heading": "Field reference",
          "paragraphs": [
            "direction: clockwise (cw, 0) or counter_clockwise (ccw, 1). It is a rotation setting, not a start/stop switch."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"direction\":\"counter_clockwise\"}"
        }
      ]
    },
    {
      "name": "Chemical Turret (placed chemical sprayer)",
      "group": "Diesel Generators",
      "description": "Set target angles, start/stop sustained spraying, or request a single spray. This controls the placed block and still requires fluid and kinetic power. Rotation follows the original smooth movement.",
      "example": "{\"yaw\":90,\"pitch\":-20,\"spray\":true,\"spray_once\":false}",
      "fields": "yaw, pitch, spray (sustained), spray_once (single spray)",
      "mod": "Create Diesel Generators",
      "sections": [
        {
          "heading": "Angles and shorthand",
          "paragraphs": [
            "yaw accepts -360000–360000 degrees and normalizes to 0–360; pitch accepts -50–11 degrees, with negative values aiming upward. Send 90,-20 or [90,-20] to set both; a bare number changes only yaw."
          ],
          "code": "90,-20"
        },
        {
          "heading": "Spraying",
          "paragraphs": [
            "spray=true keeps spraying even after the channel deactivates; spray=false stops sustained spraying and cancels a pending single spray. Each message with spray_once=true requests one spray without waiting for rotation to finish. External redstone may override sustained spraying; player/entity control may take over aiming. JSON may supply only the fields to change."
          ],
          "code": "{\"spray_once\":true}"
        },
        {
          "heading": "Field reference",
          "paragraphs": [
            "yaw: requested horizontal angle in degrees; large signed angles are accepted and normalized by the device.",
            "pitch: requested vertical angle in degrees, −50–11.",
            "spray: true requests sustained spraying; false stops that request. Actual spraying also depends on fluid and native conditions.",
            "spray_once: true requests a single spray; false does not schedule another one-shot; spray:false clears a pending one-shot. Omitted fields retain their state."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"yaw\":90,\"pitch\":-20,\"spray\":true,\"spray_once\":false}"
        }
      ]
    },
    {
      "name": "Burner",
      "group": "Diesel Generators",
      "description": "burn_rate is the valve opening from 0 to 1. Actual heat depends on fuel; mechanical valve movement and external redstone still adjust or override it under the original rules.",
      "example": "{\"burn_rate\":0.5}",
      "fields": "burn_rate (0–1)",
      "mod": "Create Diesel Generators",
      "sections": [
        {
          "heading": "Shorthand",
          "paragraphs": [
            "Bare 0.5 sets half opening, while 0 closes the valve. Burn rate is not fuel consumption per tick and does not bypass fuel requirements."
          ],
          "code": "0.5"
        },
        {
          "heading": "Field reference",
          "paragraphs": [
            "burn_rate: valve opening from 0 to 1, including decimals; 0 closes the valve and 1 fully opens it. It is not a fuel-consumption amount per tick."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"burn_rate\":0.5}"
        }
      ]
    },
    {
      "name": "Pumpjack Crank",
      "group": "Diesel Generators",
      "description": "Set crank size: normal is 0, large is 1. Original pumpjack assembly and connection requirements still apply.",
      "example": "{\"size\":\"large\"}",
      "fields": "size (normal / large, 0 / 1)",
      "mod": "Create Diesel Generators",
      "sections": [
        {
          "heading": "Shorthand",
          "paragraphs": [
            "Send bare 1 or large."
          ],
          "code": "1"
        },
        {
          "heading": "Field reference",
          "paragraphs": [
            "size: normal (0) or large (1), selecting the native crank-size option."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"size\":\"large\"}"
        }
      ]
    },
    {
      "name": "Centrifugal Clutch",
      "group": "Create: Connected",
      "description": "speed_threshold = rotation speed threshold for engaging/disengaging transmission (-256 to 256). Positive values engage when speed reaches the threshold; negative values engage only when speed falls below the threshold.",
      "example": "{\"speed_threshold\":64}",
      "fields": "speed_threshold (−256–256)",
      "mod": "Create: Connected",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "speed_threshold: signed native coupling threshold in RPM, −256–256. A negative setting inverts the coupling rule."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"speed_threshold\":64}"
        }
      ]
    },
    {
      "name": "Flywheel Clutch",
      "group": "Create: Connected",
      "description": "direction = permitted rotation direction for transmission (clockwise/counter_clockwise or 0/1).",
      "example": "{\"direction\":\"clockwise\"}",
      "fields": "direction",
      "mod": "Create: Connected",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "direction: permitted coupling direction, clockwise (0) or counter_clockwise (1)."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"direction\":\"clockwise\"}"
        }
      ]
    },
    {
      "name": "Kinetic Battery",
      "group": "Create: Connected",
      "description": "direction = charge/discharge direction (clockwise/counter_clockwise or 0/1).",
      "example": "{\"direction\":\"counter_clockwise\"}",
      "fields": "direction",
      "mod": "Create: Connected",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "direction: native charge/discharge rotation direction, clockwise (0) or counter_clockwise (1). This is not a numeric charge-level command."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"direction\":\"counter_clockwise\"}"
        }
      ]
    },
    {
      "name": "Kinetic Bridge",
      "group": "Create: Connected",
      "description": "stress_multiplier = stress multiplication setting (0-2048). Each increase of 10 doubles the multiplier; 40 is about 16 times.",
      "example": "{\"stress_multiplier\":40}",
      "fields": "stress_multiplier (0–2048)",
      "mod": "Create: Connected",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "stress_multiplier: the native stress-scaling control value, 0–2048. This is a value-box setting, not a direct SU amount or an unscaled multiplication ratio."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"stress_multiplier\":40}"
        }
      ]
    },
    {
      "name": "Overstress Clutch",
      "group": "Create: Connected",
      "description": "delay = disengagement delay after overstress (1-72000 ticks; the GUI displays seconds/minutes).",
      "example": "{\"delay\":100}",
      "fields": "delay (1–72000 tick)",
      "mod": "Create: Connected",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "delay: disengagement delay in game ticks, 1–72000; 20 ticks equal one second at normal tick rate."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"delay\":100}"
        }
      ]
    },
    {
      "name": "Note Block",
      "group": "Vanilla",
      "description": "instrument = sound: harp, basedrum (bass drum), snare, hat (hi-hat), bass, flute, bell, guitar, chime, xylophone, iron_xylophone, cow_bell, didgeridoo, bit (chip), banjo or pling; also zombie/skeleton/creeper/dragon/wither_skeleton/piglin head imitations and custom_head (requires a head above). note = pitch from 0 to 24, lowest to highest, covering 25 semitones.",
      "example": "{\"instrument\":\"bell\",\"note\":12}",
      "fields": "instrument, note (0–24)",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "instrument: native sound name, such as harp, bass, bell, flute or pling; head imitation sounds require the matching native setup.",
            "note: integer pitch index 0–24, from low to high; 25 semitone positions. Omitted fields retain their settings."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"instrument\":\"bell\",\"note\":12}"
        }
      ]
    },
    {
      "name": "Broadcast Speaker",
      "group": "NetMusic",
      "description": "Remotely set the live stream source, name, range and playback state. state=play starts/resumes playback; stop stops it. source accepts an m3u8 URL or the cnr1/cnr4/cnr16/cgtn presets. Live streams cannot pause: stop disconnects, and the next play reconnects. Range is 1-256 and subject to the server limit; clients must be able to access the audio.",
      "example": "{\"state\":\"play\",\"source\":\"cnr1\",\"name\":\"Factory Radio\",\"range\":64}",
      "fields": "state, source, name, range",
      "mod": "NetMusic",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "state: play starts/reconnects the live stream; stop disconnects it. Live streams have no seekable pause state.",
            "source: stream URL or cnr1/cnr4/cnr16/cgtn preset alias; up to 1024 characters.",
            "name: displayed broadcast name, up to 256 characters.",
            "range: broadcast radius in blocks, 1–256, further constrained by the server limit. Omitted configuration fields retain their values."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"state\":\"play\",\"source\":\"cnr1\",\"name\":\"Factory Radio\",\"range\":64}"
        }
      ]
    },
    {
      "name": "Dynamic Filter",
      "group": "AFN",
      "description": "Configure the receiving frequency, then insert the filter into a device filter slot. Received channel content updates item matching and quantity rules. Supports names, item IDs, tags and attributes, with disj/conj/deny matching modes.",
      "example": "mode:disj\nApple\nid:minecraft:bread\ntag:minecraft:logs\n\nQuota example: {Apple:2, minecraft:bread:1}",
      "fields": "mode, names, items, tags, attributes; quotas can use items/count and total",
      "anchor": "dynamic-filter",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "mode: disj (0) permits any matching rule; conj (1) requires all; deny (2) rejects matches. Omission keeps the saved mode; no saved mode defaults to disj.",
            "names: item-name strings, such as [\"Apple\",\"Dirt\"]. items: registry-ID strings, such as [\"minecraft:apple\"]. tags: item-tag strings, such as [\"minecraft:logs\"]. Names and IDs use different fields.",
            "attributes: complete Create attribute entries copied from the attribute editor. attribute is the native attribute object; inverted negates its test. Type-specific keys depend on the attribute; copy the exported object instead of guessing.",
            "Quota rules are separate from matching rules: items may contain objects with id/name and count. id is a registry ID, name is an item name, and count is the maximum quantity allowed through, 1–4096. quota objects or item:quantity Maps also work; at most 32 entries.",
            "total: combined quota, 0–65536; omitted or −1 adds no total limit. Quotas decrease by the quantity actually passed and reset when rewritten. truncated is stock-readout metadata, not a filtering rule.",
            "Do not mix ordinary names/items/tags/attributes with quota rules or count lists. Empty rules permit nothing; invalid updates keep the old rules.",
            "Ordinary names/items/tags lists and attributes each allow up to 32 entries. Names allow 64 characters; the complete rule document allows 4096 characters."
          ],
          "code": "{\"mode\":\"disj\",\"names\":[\"Apple\"],\"items\":[\"minecraft:bread\"],\"tags\":[\"minecraft:logs\"]}"
        },
        {
          "heading": "Item matching rules",
          "code": "mode:disj\nApple\nid:minecraft:bread\ntag:minecraft:logs"
        },
        {
          "heading": "Quota-based passage",
          "paragraphs": [
            "A stock Map or JSON containing count enables quota-based passage. Quotas decrease by the actual quantity that passes; writing again resets them."
          ],
          "code": "{Apple:2, minecraft:bread:1}"
        },
        {
          "heading": "Usage limits",
          "paragraphs": [
            "The filter does not receive while held. Empty rules allow nothing; invalid new rules preserve the previous configuration. Unconfigured output rules do not create evaluation work."
          ]
        },
        {
          "heading": "Example",
          "code": "mode:disj\nApple\nid:minecraft:bread\ntag:minecraft:logs\n\nQuota example: {Apple:2, minecraft:bread:1}"
        }
      ]
    },
    {
      "name": "Attitude Stabilizer",
      "group": "Flight Control",
      "description": "Remotely set the Attitude Stabilizer P/D gains, mode, forward direction and default enabled state. 2,0.5 sets P/D together. mode accepts LEVEL_NO_YAW, LEVEL or HOLD_CURRENT; forward is north/east/south/west. Omitted fields retain their current values.",
      "example": "{\"p\":2,\"d\":0.5,\"mode\":\"LEVEL_NO_YAW\",\"forward\":\"north\",\"enabled\":true}",
      "fields": "p, d, mode, forward, enabled; pair shorthand: 2,0.5",
      "mod": "Create: Flight Control ≥ 0.8.3",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "p: proportional gain; d: derivative/damping gain. Both are decimals and the device uses their absolute values.",
            "mode: LEVEL_NO_YAW levels without locking heading; LEVEL levels and holds heading; HOLD_CURRENT holds the captured current attitude.",
            "forward: the body’s forward direction, north/east/south/west.",
            "enabled: default enabled state, true/false; native redstone switching still applies. Omitted fields retain their settings."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"p\":2,\"d\":0.5,\"mode\":\"LEVEL_NO_YAW\",\"forward\":\"north\",\"enabled\":true}"
        }
      ]
    },
    {
      "name": "Altitude Stabilizer",
      "group": "Flight Control",
      "description": "Remotely set the Altitude Stabilizer P/D, mode, preset altitude, capture delay, step and default enabled state. mode accepts hold_current, hold_preset or minimum_altitude. Providing altitude enables preset altitude. Omitted fields retain their current values.",
      "example": "{\"p\":2,\"d\":0.5,\"mode\":\"hold_preset\",\"altitude\":20}",
      "fields": "p, d, mode, altitude, delay, step, enabled; pair shorthand: 2,0.5",
      "mod": "Create: Flight Control ≥ 0.8.3",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "p: proportional altitude gain; d: derivative/damping gain. The device uses their absolute values.",
            "mode: hold_current captures the current altitude; hold_preset holds the configured altitude; minimum_altitude enforces a minimum altitude.",
            "altitude: preset world altitude; providing it enables the preset-altitude value.",
            "delay: delay before capturing current altitude, in seconds, 0–3600.",
            "step: nonnegative preset-altitude adjustment step.",
            "enabled: default enabled state. Omitted fields retain their settings."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"p\":2,\"d\":0.5,\"mode\":\"hold_preset\",\"altitude\":20}"
        }
      ]
    },
    {
      "name": "Distance Coupler",
      "group": "Flight Control",
      "description": "Change P/D, target distance interval, inversion and sampling mode. 2,0.5 sets both gains; range 4 12 sets min/max together. Distance ranges from 0 to 128; mode accepts AVERAGE, MAX or MIN. enabled changes the default coupling state; the redstone proxy master switch still inverts it according to the device rules.",
      "example": "{\"p\":2,\"d\":0.5,\"min\":4,\"max\":12,\"invert\":false,\"mode\":\"AVERAGE\"}",
      "fields": "p, d, min, max, invert, mode, enabled",
      "mod": "Create: Flight Control ≥ 0.8.3",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "p: proportional coupling gain; d: derivative/damping gain; negative values are treated as absolute values.",
            "min/max: lower/upper target distance in blocks, 0–128; min must not exceed max.",
            "invert: true inverts the selected distance interval; false uses it normally.",
            "mode: AVERAGE uses the average distance sample, MAX the maximum, and MIN the minimum.",
            "enabled: default coupling state; the native redstone proxy can invert it. Omitted fields retain their settings."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"p\":2,\"d\":0.5,\"min\":4,\"max\":12,\"invert\":false,\"mode\":\"AVERAGE\"}"
        }
      ]
    },
    {
      "name": "Linear Velocity Coupler",
      "group": "Flight Control",
      "description": "Set P/D gains and positive/negative linear speed limits for the body X/Y/Z axes. The six-value shorthand takes paired values per axis: X-P, X-D, Y-P, Y-D, Z-P, Z-D. x/y/z set the positive and negative speed limits for each axis. Negative gains and limits are treated as absolute values.",
      "example": "1,0.1,2,0.2,3,0.3",
      "fields": "enabled, px, py, pz, dx, dy, dz, xp, xn, yp, yn, zp, zn",
      "mod": "Create: Flight Control ≥ 0.8.3",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "px/py/pz: proportional gains for the body X/Y/Z axes; dx/dy/dz: derivative/damping gains for the corresponding axes.",
            "xp/xn: positive/negative X-axis linear-speed limit magnitudes; yp/yn: positive/negative Y-axis magnitudes; zp/zn: positive/negative Z-axis magnitudes. These are native body-axis settings, not world-coordinate positions.",
            "enabled: default coupling state. Gains and limit magnitudes are treated as absolute values; omitted fields retain their settings.",
            "A six-value shorthand uses X-P,X-D,Y-P,Y-D,Z-P,Z-D order, for example 1,0.1,2,0.2,3,0.3. Named x/y/z groups set the two directional limits for an axis."
          ]
        },
        {
          "heading": "Example",
          "code": "1,0.1,2,0.2,3,0.3"
        }
      ]
    },
    {
      "name": "Angular Velocity Coupler",
      "group": "Flight Control",
      "description": "Set P/D gains and positive/negative angular speed limits for the body X/Y/Z axes. The six-value shorthand takes paired values per axis: X-P, X-D, Y-P, Y-D, Z-P, Z-D. x/y/z set the positive and negative speed limits for each axis. Negative gains and limits are treated as absolute values.",
      "example": "1,0.1,2,0.2,3,0.3",
      "fields": "enabled, px, py, pz, dx, dy, dz, xp, xn, yp, yn, zp, zn",
      "mod": "Create: Flight Control ≥ 0.8.3",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "px/py/pz: proportional gains for the body X/Y/Z axes; dx/dy/dz: derivative/damping gains for the corresponding axes.",
            "xp/xn: positive/negative X-axis angular-speed limit magnitudes; yp/yn: positive/negative Y-axis magnitudes; zp/zn: positive/negative Z-axis magnitudes. These are native body-axis settings, not world-coordinate positions.",
            "enabled: default coupling state. Gains and limit magnitudes are treated as absolute values; omitted fields retain their settings.",
            "A six-value shorthand uses X-P,X-D,Y-P,Y-D,Z-P,Z-D order, for example 1,0.1,2,0.2,3,0.3. Named x/y/z groups set the two directional limits for an axis."
          ]
        },
        {
          "heading": "Example",
          "code": "1,0.1,2,0.2,3,0.3"
        }
      ]
    },
    {
      "name": "Flight Control Terminal",
      "group": "Flight Control",
      "description": "Change the Flight Control Terminal sensitivity, direction, three-axis P/D, acceleration and angular speed limits, plus independent P/D and angular speed for redstone control. pitch_pd, yaw_pd and roll_pd group each axis P/D; redstone_pitch_pd and related fields set redstone parameters, while rpd sets redstone P/D for all three axes at once. sensitivity: 0.01-1; max_aim_angle: 10-89 degrees; P/D and acceleration: 0-100; angular speed: 0-4 pi. Omitted fields retain their current values.",
      "example": "2,0.4",
      "fields": "enabled, forward, sensitivity, max_aim_angle, pitch_p, pitch_d, yaw_p, yaw_d, roll_p, roll_d, max_pitch_acceleration, max_yaw_acceleration, max_roll_acceleration, max_bank_angle, aggressive_turn_angle, crosshair_distance, max_pitch_velocity, max_yaw_velocity, max_roll_velocity, redstone_pitch_p, redstone_pitch_d, redstone_yaw_p, redstone_yaw_d, redstone_roll_p, redstone_roll_d, redstone_max_pitch_velocity, redstone_max_yaw_velocity, redstone_max_roll_velocity, camera_y_offset, target_y_offset, sync_max_angular_velocity",
      "mod": "Create: Flight Control ≥ 0.8.3",
      "sections": [
        {
          "heading": "Base and mouse-control fields",
          "paragraphs": [
            "enabled: default enabled state, true/false. forward: nose direction, north/east/south/west. Omitted fields keep their settings.",
            "sensitivity: mouse sensitivity, 0.01–1. max_aim_angle: maximum aim angle, 10–89 degrees.",
            "pitch_p/pitch_d, yaw_p/yaw_d and roll_p/roll_d: pitch, yaw and roll P/D gains, each 0–100. P responds to error; D damps changes and oscillation.",
            "max_pitch_acceleration, max_yaw_acceleration, max_roll_acceleration: corresponding angular-acceleration caps, each 0–100 in native control units.",
            "max_bank_angle: maximum bank, 0–89 degrees. aggressive_turn_angle: turn angle producing full banking, 1–180 degrees. crosshair_distance: nose-crosshair distance, 0–1024 blocks.",
            "max_pitch_velocity, max_yaw_velocity, max_roll_velocity: corresponding angular-speed caps, each 0–4π in native units, not RPM."
          ]
        },
        {
          "heading": "Redstone and camera fields",
          "paragraphs": [
            "redstone_pitch_p/redstone_pitch_d, redstone_yaw_p/redstone_yaw_d and redstone_roll_p/redstone_roll_d: independent redstone P/D gains for each axis, each 0–100.",
            "redstone_max_pitch_velocity, redstone_max_yaw_velocity, redstone_max_roll_velocity: corresponding redstone angular-speed caps, 0–4π in native units.",
            "camera_y_offset: camera-center vertical offset, −16–16. target_y_offset: mouse-target-circle reference offset, −0.4–0.4.",
            "sync_max_angular_velocity: true enables native maximum-angular-speed synchronization; false disables it. Related behavior follows the Flight Control GUI.",
            "Bare 2,0.4 sets redstone_pitch_p/redstone_pitch_d. Six values set redstone pitch P,D, yaw P,D, roll P,D in that order. pitch_pd/yaw_pd/roll_pd instead configure the mouse-control gain groups."
          ],
          "code": "{\"redstone_pitch_p\":2,\"redstone_pitch_d\":0.4,\"redstone_yaw_p\":2,\"redstone_yaw_d\":0.4,\"redstone_roll_p\":2,\"redstone_roll_d\":0.4}"
        },
        {
          "heading": "Complete JSON field example",
          "paragraphs": [
            "These values demonstrate all keys, not recommended tuning. Remove keys you do not want to change."
          ],
          "code": "{\"enabled\":true,\"forward\":\"north\",\"sensitivity\":0.5,\"max_aim_angle\":45,\"pitch_p\":2,\"pitch_d\":0.4,\"yaw_p\":2,\"yaw_d\":0.4,\"roll_p\":2,\"roll_d\":0.4,\"max_pitch_acceleration\":10,\"max_yaw_acceleration\":10,\"max_roll_acceleration\":10,\"max_bank_angle\":30,\"aggressive_turn_angle\":45,\"crosshair_distance\":64,\"max_pitch_velocity\":1,\"max_yaw_velocity\":1,\"max_roll_velocity\":1,\"redstone_pitch_p\":2,\"redstone_pitch_d\":0.4,\"redstone_yaw_p\":2,\"redstone_yaw_d\":0.4,\"redstone_roll_p\":2,\"redstone_roll_d\":0.4,\"redstone_max_pitch_velocity\":1,\"redstone_max_yaw_velocity\":1,\"redstone_max_roll_velocity\":1,\"camera_y_offset\":0,\"target_y_offset\":0,\"sync_max_angular_velocity\":false}"
        },
        {
          "heading": "Example",
          "code": "2,0.4"
        }
      ]
    },
    {
      "name": "Attitude Projector",
      "group": "Flight Control",
      "description": "Change the attitude projection height, size, ground plane position and visible elements. height: 0.5-3; scale: 0.25-4; ground_height: -1 to 1. show_ground/show_axes control visibility of the ground plane and body axes.",
      "example": "{\"height\":1.5,\"scale\":1.2,\"ground_height\":0,\"show_ground\":true,\"show_axes\":true}",
      "fields": "height, scale, ground_height, show_ground, show_axes",
      "mod": "Create: Flight Control ≥ 0.8.3",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "height: projection height, 0.5–3.",
            "scale: projection size multiplier, 0.25–4; a bare number sets scale.",
            "ground_height: ground-plane height relative to the projection, −1–1.",
            "show_ground: whether the projected ground plane is visible.",
            "show_axes: whether body axes are visible. Omitted fields retain their settings."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"height\":1.5,\"scale\":1.2,\"ground_height\":0,\"show_ground\":true,\"show_axes\":true}"
        }
      ]
    },
    {
      "name": "HUD Projector",
      "group": "Flight Control",
      "description": "Change the HUD projection height, front/back position, size and forward direction. height: 0.5-6; depth: -1 to 2; scale: 0.5-3. forward accepts north/east/south/west.",
      "example": "{\"height\":2,\"depth\":0.25,\"scale\":1.2,\"forward\":\"north\"}",
      "fields": "height, depth, scale, forward",
      "mod": "Create: Flight Control ≥ 0.8.3",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "height: projection height, 0.5–6.",
            "depth: front/back projection offset, −1–2.",
            "scale: HUD size multiplier, 0.5–3; a bare number sets scale.",
            "forward: body-forward direction, north/east/south/west. Omitted fields retain their settings."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"height\":2,\"depth\":0.25,\"scale\":1.2,\"forward\":\"north\"}"
        }
      ]
    },
    {
      "name": "Auto Yaw Controller",
      "group": "Create: Radar",
      "description": "Set angle, limits and move/stop/reset actions using a bare number or complete/partial JSON. Original rotational-power requirements remain.",
      "example": "90",
      "mod": "Create: Radar 5.0.0+",
      "fields": "angle, min_angle, max_angle, action",
      "sections": [
        {
          "heading": "Angles, Limits and Actions",
          "paragraphs": [
            "A bare number sets angle; JSON may contain only changed fields. angle accepts -360 to 360 degrees; min_angle/max_angle accept -180 to 180 degrees relative to the original neutral orientation. The device validates actual limits. action accepts move, stop and reset.",
            "stop/reset affect the current action; original automatic fire control may take over again."
          ],
          "code": "{\"angle\":90,\"min_angle\":-180,\"max_angle\":180,\"action\":\"move\"}"
        },
        {
          "heading": "Field reference",
          "paragraphs": [
            "angle: requested controller yaw in degrees, −360–360; a bare number sets it.",
            "min_angle/max_angle: permitted yaw offsets from the native neutral orientation, −180–180. The full −180 to 180 range permits a full revolution.",
            "action: move applies angle; stop stops the current controller movement; reset returns to its native initial orientation. Native automatic fire control may take over again."
          ]
        }
      ]
    },
    {
      "name": "Auto Pitch Controller",
      "group": "Create: Radar",
      "description": "Set angles/limits or give the original fire-control system a world position or detected target ID; radar control can be restored.",
      "example": "{\"target\":[128,64,-32],\"mode\":\"aim_only\"}",
      "mod": "Create: Radar 5.0.0+",
      "fields": "angle, min_angle, max_angle, action, target, target_id, mode",
      "sections": [
        {
          "heading": "Angles, limits and actions",
          "paragraphs": [
            "angle: decimal pitch, −90–90 degrees; a bare number sets it. min_angle/max_angle: user limits in the same range, intersected with the actual cannon limits.",
            "action: move (0) applies the angle, stop (1) stops the current action, reset (2) returns to zero. Use only move with angle. Angle/action commands do not request ballistic compensation.",
            "Partial JSON keeps omitted settings. stop/reset affect the current action; native automatic fire control can take over again."
          ],
          "code": "{\"angle\":45,\"min_angle\":-90,\"max_angle\":90,\"action\":\"move\"}"
        },
        {
          "heading": "World targets and firing modes",
          "paragraphs": [
            "target: absolute integer world [x,y,z], aimed at the block center. Decimal input truncates toward zero. Do not combine target with angle or target_id.",
            "mode: aim_only (2, default with target) requests native compensated aiming without automatic fire. manual_target (1) permits firing when native aim, range, ammunition and safe-zone conditions pass. auto (0)/release (3) restore radar control and must not accompany target.",
            "Coordinate control lasts only while the source channel is active and both endpoints are loaded. Inactivity/unloading restores radar control without changing the Target Filter auto_target switch. Ordinary angle, limit, filter, safe-zone and identity settings are saved once."
          ],
          "code": "{\"target\":[128,64,-32],\"mode\":\"aim_only\"}"
        },
        {
          "heading": "Example: compensated aiming at world coordinates",
          "paragraphs": [
            "Assemble and power the Cannon Mount and native yaw/pitch controllers first. Point Mailbox Automatic Output at this controller, send the example and keep its source channel active. Coordinates are absolute world positions, not turret offsets.",
            "Radar calculates lead and drop from the current muzzle, ammunition and motion, then drives the native controllers. Test with aim_only; switch to manual_target when firing should be allowed.",
            "Without a valid ballistic solution, native control can initially aim in a straight line but does not allow this path to fire automatically. An angle reading alone does not prove a valid solution. Stop the source or send {\"mode\":\"release\"} to restore control; this is not a permanent cease-fire."
          ],
          "code": "{\"target\":[128,64,-32],\"mode\":\"aim_only\"}"
        },
        {
          "heading": "Example: track a real target ID",
          "paragraphs": [
            "At a Network Controller or Radar Monitor, select only Target ID in the source Mailbox and check that its value is not empty. Point the receiving Mailbox at this controller and use the template below. For Detailed Contacts, use {\"target_id\":\"${$.tracks[0].id}\"} with an index you have verified.",
            "target_id selects the real contact for the connected network and retains native tracking/motion prediction. It is not a frequency, player name, coordinate or invented ID. Send target_id alone in JSON, without aim_only/manual_target; firing follows the network filters. A missing network or unresolved/disappeared ID rejects selection. Repeated static coordinates are not equivalent to a tracked contact."
          ],
          "code": "{\"target_id\":\"${$[0]}\"}"
        }
      ]
    },
    {
      "name": "T-Pitch Controller",
      "group": "Create: Radar",
      "description": "Set angles/limits or give the original fire-control system a world position or detected target ID; radar control can be restored.",
      "example": "{\"target\":[128,64,-32],\"mode\":\"aim_only\"}",
      "mod": "Create: Radar 5.0.0+",
      "fields": "angle, min_angle, max_angle, action, target, target_id, mode",
      "sections": [
        {
          "heading": "Angles, limits and actions",
          "paragraphs": [
            "angle: decimal pitch, −90–90 degrees; a bare number sets it. min_angle/max_angle: user limits in the same range, intersected with the actual cannon limits.",
            "action: move (0) applies the angle, stop (1) stops the current action, reset (2) returns to zero. Use only move with angle. Angle/action commands do not request ballistic compensation.",
            "Partial JSON keeps omitted settings. stop/reset affect the current action; native automatic fire control can take over again."
          ],
          "code": "{\"angle\":45,\"min_angle\":-90,\"max_angle\":90,\"action\":\"move\"}"
        },
        {
          "heading": "World targets and firing modes",
          "paragraphs": [
            "target: absolute integer world [x,y,z], aimed at the block center. Decimal input truncates toward zero. Do not combine target with angle or target_id.",
            "mode: aim_only (2, default with target) requests native compensated aiming without automatic fire. manual_target (1) permits firing when native aim, range, ammunition and safe-zone conditions pass. auto (0)/release (3) restore radar control and must not accompany target.",
            "Coordinate control lasts only while the source channel is active and both endpoints are loaded. Inactivity/unloading restores radar control without changing the Target Filter auto_target switch. Ordinary angle, limit, filter, safe-zone and identity settings are saved once."
          ],
          "code": "{\"target\":[128,64,-32],\"mode\":\"aim_only\"}"
        },
        {
          "heading": "Example: compensated aiming at world coordinates",
          "paragraphs": [
            "Assemble and power the Cannon Mount and native yaw/pitch controllers first. Point Mailbox Automatic Output at this controller, send the example and keep its source channel active. Coordinates are absolute world positions, not turret offsets.",
            "Radar calculates lead and drop from the current muzzle, ammunition and motion, then drives the native controllers. Test with aim_only; switch to manual_target when firing should be allowed.",
            "Without a valid ballistic solution, native control can initially aim in a straight line but does not allow this path to fire automatically. An angle reading alone does not prove a valid solution. Stop the source or send {\"mode\":\"release\"} to restore control; this is not a permanent cease-fire."
          ],
          "code": "{\"target\":[128,64,-32],\"mode\":\"aim_only\"}"
        },
        {
          "heading": "Example: track a real target ID",
          "paragraphs": [
            "At a Network Controller or Radar Monitor, select only Target ID in the source Mailbox and check that its value is not empty. Point the receiving Mailbox at this controller and use the template below. For Detailed Contacts, use {\"target_id\":\"${$.tracks[0].id}\"} with an index you have verified.",
            "target_id selects the real contact for the connected network and retains native tracking/motion prediction. It is not a frequency, player name, coordinate or invented ID. Send target_id alone in JSON, without aim_only/manual_target; firing follows the network filters. A missing network or unresolved/disappeared ID rejects selection. Repeated static coordinates are not equivalent to a tracked contact."
          ],
          "code": "{\"target_id\":\"${$[0]}\"}"
        }
      ]
    },
    {
      "name": "Network Controller",
      "group": "Create: Radar",
      "description": "Select a radar target, update real installed filters and set network safe zones. A monitor resolves its controller and network; original fire-control rules remain.",
      "example": "{\"clear_target\":true}",
      "mod": "Create: Radar 5.0.0+",
      "fields": "target_id, clear_target, detect_*, ignore_names, identification_code, target_*, auto_target, line_of_sight, prefer_high_arc, safe_zones, clear_safe_zones",
      "sections": [
        {
          "heading": "Select or clear a target",
          "paragraphs": [
            "target_id: a real contact identity returned by Target ID for the selected contact, or tracks[i].id in Detailed Contacts for candidates. It is not a frequency, name or invented index. These devices accept a bare ID; empty text clears selection.",
            "clear_target=true clears selection; false does nothing. Selection affects the whole network. With auto_target still enabled, native selection can resume after about 20 ticks; use auto_target=false to stop automatic selection persistently."
          ],
          "code": "{\"clear_target\":true}"
        },
        {
          "heading": "Installed filter fields",
          "paragraphs": [
            "Detection Filter: detect_player (players), detect_sable (Sable structures), detect_contraption (Create contraptions), detect_mob (hostile mobs), detect_projectile (projectiles), detect_animal (animals), detect_item (dropped items), all true/false.",
            "Identification Filter: ignore_names is a list of names to ignore; identification_code is the code, up to 10 characters.",
            "Target Filter: target_player (players), target_contraption (native structure category), target_mob (hostile mobs), target_animal (animals), target_projectile (projectiles), all true/false. Categories follow the installed Radar version.",
            "auto_target toggles automatic selection; line_of_sight toggles its native sight rule; prefer_high_arc toggles preference for a high ballistic arc. All are Target Filter booleans and preserve other native fire-control checks.",
            "Install the corresponding real filter first. Missing cards reject their settings; no cards are created. Partial JSON keeps omitted values."
          ],
          "code": "{\"detect_player\":true,\"detect_projectile\":true,\"auto_target\":false}"
        },
        {
          "heading": "Safe zones",
          "paragraphs": [
            "safe_zones replaces the full list, not appends. from/to are inclusive opposite world-block corners [x,y,z], with integer coordinates. [] or clear_safe_zones=true clears all zones; omitted fields keep the old zones.",
            "Without structure, axes are world axes and zones stay fixed. structure must be a loaded Sable structure UUID; from/to then use its storage-local coordinates and the zone moves with that structure."
          ],
          "code": "{\"safe_zones\":[{\"from\":[0,60,0],\"to\":[16,80,16]}]}"
        },
        {
          "heading": "Example: relay a selected target",
          "paragraphs": [
            "Select a contact in the native Radar Monitor. Attach Mailbox A to that monitor or its Network Controller and select only Target ID in Automatic Read. Empty means no readable selection.",
            "Give receiving Mailbox B the same frequency and point Automatic Output at the destination Network Controller or Radar Monitor. Use the template and activate A. The destination network must resolve that real contact; IDs do not create contacts or bypass native fire-control rules."
          ],
          "code": "{\"target_id\":\"${$[0]}\"}"
        },
        {
          "heading": "Example: choose a candidate",
          "paragraphs": [
            "Select only Detailed Contacts on the reading Mailbox. Inspect tracks to identify the intended contact by position/category. The template takes the first ID; [0] is ID-sort order, not nearest, most dangerous or selected.",
            "Send the result to a receiving Mailbox that automatically outputs to this controller/monitor, then activate the source. Its network must resolve the ID; native compensation, tracking and filters handle the target.",
            "Replace the index with one you verified, or use a constant such as {\"target_id\":\"f3b1a6a0-1dbd-4d59-9bd0-0d27bb230f79\"} after replacing the illustrative UUID with an actual readout. Multiple readings add localized outer keys, so inspect the preview instead of assuming $.tracks is at the root."
          ],
          "code": "{\"target_id\":\"${$.tracks[0].id}\"}"
        }
      ]
    },
    {
      "name": "Radar Monitor",
      "group": "Create: Radar",
      "description": "Select a radar target, update real installed filters and set network safe zones. A monitor resolves its controller and network; original fire-control rules remain.",
      "example": "{\"clear_target\":true}",
      "mod": "Create: Radar 5.0.0+",
      "fields": "target_id, clear_target, detect_*, ignore_names, identification_code, target_*, auto_target, line_of_sight, prefer_high_arc, safe_zones, clear_safe_zones",
      "sections": [
        {
          "heading": "Select or clear a target",
          "paragraphs": [
            "target_id: a real contact identity returned by Target ID for the selected contact, or tracks[i].id in Detailed Contacts for candidates. It is not a frequency, name or invented index. These devices accept a bare ID; empty text clears selection.",
            "clear_target=true clears selection; false does nothing. Selection affects the whole network. With auto_target still enabled, native selection can resume after about 20 ticks; use auto_target=false to stop automatic selection persistently."
          ],
          "code": "{\"clear_target\":true}"
        },
        {
          "heading": "Installed filter fields",
          "paragraphs": [
            "Detection Filter: detect_player (players), detect_sable (Sable structures), detect_contraption (Create contraptions), detect_mob (hostile mobs), detect_projectile (projectiles), detect_animal (animals), detect_item (dropped items), all true/false.",
            "Identification Filter: ignore_names is a list of names to ignore; identification_code is the code, up to 10 characters.",
            "Target Filter: target_player (players), target_contraption (native structure category), target_mob (hostile mobs), target_animal (animals), target_projectile (projectiles), all true/false. Categories follow the installed Radar version.",
            "auto_target toggles automatic selection; line_of_sight toggles its native sight rule; prefer_high_arc toggles preference for a high ballistic arc. All are Target Filter booleans and preserve other native fire-control checks.",
            "Install the corresponding real filter first. Missing cards reject their settings; no cards are created. Partial JSON keeps omitted values."
          ],
          "code": "{\"detect_player\":true,\"detect_projectile\":true,\"auto_target\":false}"
        },
        {
          "heading": "Safe zones",
          "paragraphs": [
            "safe_zones replaces the full list, not appends. from/to are inclusive opposite world-block corners [x,y,z], with integer coordinates. [] or clear_safe_zones=true clears all zones; omitted fields keep the old zones.",
            "Without structure, axes are world axes and zones stay fixed. structure must be a loaded Sable structure UUID; from/to then use its storage-local coordinates and the zone moves with that structure."
          ],
          "code": "{\"safe_zones\":[{\"from\":[0,60,0],\"to\":[16,80,16]}]}"
        },
        {
          "heading": "Example: relay a selected target",
          "paragraphs": [
            "Select a contact in the native Radar Monitor. Attach Mailbox A to that monitor or its Network Controller and select only Target ID in Automatic Read. Empty means no readable selection.",
            "Give receiving Mailbox B the same frequency and point Automatic Output at the destination Network Controller or Radar Monitor. Use the template and activate A. The destination network must resolve that real contact; IDs do not create contacts or bypass native fire-control rules."
          ],
          "code": "{\"target_id\":\"${$[0]}\"}"
        },
        {
          "heading": "Example: choose a candidate",
          "paragraphs": [
            "Select only Detailed Contacts on the reading Mailbox. Inspect tracks to identify the intended contact by position/category. The template takes the first ID; [0] is ID-sort order, not nearest, most dangerous or selected.",
            "Send the result to a receiving Mailbox that automatically outputs to this controller/monitor, then activate the source. Its network must resolve the ID; native compensation, tracking and filters handle the target.",
            "Replace the index with one you verified, or use a constant such as {\"target_id\":\"f3b1a6a0-1dbd-4d59-9bd0-0d27bb230f79\"} after replacing the illustrative UUID with an actual readout. Multiple readings add localized outer keys, so inspect the preview instead of assuming $.tracks is at the root."
          ],
          "code": "{\"target_id\":\"${$.tracks[0].id}\"}"
        }
      ]
    },
    {
      "name": "Sky Radar",
      "group": "Create: Radar",
      "description": "A bare number or yaw sets manual yaw. resume_rotation=true resumes shaft-driven rotation; do not request both actions in one message.",
      "example": "{\"yaw\":90}",
      "mod": "Create: Radar 5.0.0+",
      "fields": "yaw, resume_rotation",
      "sections": [
        {
          "heading": "Resume Original Rotation",
          "paragraphs": [
            "This does not create power or change the rotational network."
          ],
          "code": "{\"resume_rotation\":true}"
        },
        {
          "heading": "Field reference",
          "paragraphs": [
            "yaw: manual sweep yaw in degrees, −360–360; a bare number sets it.",
            "resume_rotation: true releases manual yaw and resumes shaft-driven rotation. Do not supply yaw and resume_rotation=true together."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"yaw\":90}"
        }
      ]
    },
    {
      "name": "Directional Jammer",
      "group": "Create: Radar",
      "description": "Set target yaw, pitch and enabled state. Actual discharge still requires rotation, redstone, a completed charge and a selected emitter.",
      "example": "{\"yaw\":90,\"pitch\":0,\"enabled\":true}",
      "mod": "Create: Radar 5.0.0+",
      "fields": "yaw, pitch, enabled",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "yaw: target horizontal angle in degrees, −360–360.",
            "pitch: target vertical angle in degrees, −90–90.",
            "enabled: whether AFN allows the jammer to operate. Rotation, redstone, charge and selected-source requirements remain native; omitted fields retain their settings."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"yaw\":90,\"pitch\":0,\"enabled\":true}"
        }
      ]
    },
    {
      "name": "Identification Transponder",
      "group": "Create: Radar",
      "description": "Bare text changes the containing Sable structure name; JSON accepts name and code. Names allow up to 20 characters and codes up to 10. The structure must be loaded. name changes only that structure; code is shared with loaded connected structures while preserving their individual names.",
      "example": "{\"name\":\"airship\",\"code\":\"fleet_1\"}",
      "mod": "Create: Radar 5.0.0+",
      "fields": "name, code",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "name: name of the loaded Sable structure containing the transponder, up to 20 characters; bare text sets it.",
            "code: identification code, up to 10 characters. The code is shared with loaded connected structures while their own names are preserved."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"name\":\"airship\",\"code\":\"fleet_1\"}"
        }
      ]
    },
    {
      "name": "Fire Controller",
      "group": "Create: Radar",
      "description": "Bare true/false or powered sets firing state. true is maintained only while the source channel stays active; inactivity or target unloading releases it. false does not permanently prevent original automatic fire control from firing again. Prefer an independently controlled Fire Controller, or manual_target on a Pitch Controller for aimed firing.",
      "example": "{\"powered\":true}",
      "fields": "powered",
      "mod": "Create: Radar 5.0.0+",
      "sections": [
        {
          "heading": "Field reference",
          "paragraphs": [
            "powered: true maintains the AFN firing request while its source channel stays active; false clears it. Inactivity/unloading releases AFN control. This is not a permanent veto on the original automatic fire-control system."
          ]
        },
        {
          "heading": "Example",
          "code": "{\"powered\":true}"
        }
      ]
    },
    {
      "name": "Electric Motor (all colours)",
      "group": "Electro Energetics",
      "description": "speed: integer RPM from -256 to 256; the sign selects direction and 0 stops. Writing selects the native fixed-speed mode; electrical power and usable stress capacity are still required.",
      "example": "64",
      "sections": [
        {
          "heading": "Usage",
          "paragraphs": [
            "Send a value or full or partial JSON. Extra fields are ignored. Values use the device’s units and step size."
          ]
        },
        {
          "heading": "Parameter",
          "paragraphs": [
            "speed: integer RPM from -256 to 256; the sign selects direction and 0 stops. Writing selects the native fixed-speed mode; electrical power and usable stress capacity are still required."
          ]
        },
        {
          "heading": "Examples",
          "code": "64\n{\"speed\":64}"
        }
      ]
    },
    {
      "name": "Resistor / Creative Resistor",
      "group": "Electro Energetics",
      "description": "resistance: 0–1000000 ohms, in 0.001-ohm steps.",
      "example": "100",
      "sections": [
        {
          "heading": "Usage",
          "paragraphs": [
            "Send a value or full or partial JSON. Extra fields are ignored. Values use the device’s units and step size."
          ]
        },
        {
          "heading": "Parameter",
          "paragraphs": [
            "resistance: 0–1000000 ohms, in 0.001-ohm steps."
          ]
        },
        {
          "heading": "Examples",
          "code": "100\n{\"resistance\":100}"
        }
      ]
    },
    {
      "name": "Potentiometer",
      "group": "Electro Energetics",
      "description": "resistance: maximum resistance, 0–1000000 ohms in 0.001-ohm steps. Kinetic rotation still controls the wiper position.",
      "example": "100",
      "sections": [
        {
          "heading": "Usage",
          "paragraphs": [
            "Send a value or full or partial JSON. Extra fields are ignored. Values use the device’s units and step size."
          ]
        },
        {
          "heading": "Parameter",
          "paragraphs": [
            "resistance: maximum resistance, 0–1000000 ohms in 0.001-ohm steps. Kinetic rotation still controls the wiper position."
          ]
        },
        {
          "heading": "Examples",
          "code": "100\n{\"resistance\":100}"
        }
      ]
    },
    {
      "name": "Redstone Potentiometer",
      "group": "Electro Energetics",
      "description": "resistance: maximum resistance, 0–1000000 ohms in 0.001-ohm steps. Redstone still controls the wiper position.",
      "example": "100",
      "sections": [
        {
          "heading": "Usage",
          "paragraphs": [
            "Send a value or full or partial JSON. Extra fields are ignored. Values use the device’s units and step size."
          ]
        },
        {
          "heading": "Parameter",
          "paragraphs": [
            "resistance: maximum resistance, 0–1000000 ohms in 0.001-ohm steps. Redstone still controls the wiper position."
          ]
        },
        {
          "heading": "Examples",
          "code": "100\n{\"resistance\":100}"
        }
      ]
    },
    {
      "name": "Capacitor",
      "group": "Electro Energetics",
      "description": "capacitance: 0–1 F in 0.000000001-F steps. For example, 0.000001 means 1 μF.",
      "example": "1e-06",
      "sections": [
        {
          "heading": "Usage",
          "paragraphs": [
            "Send a value or full or partial JSON. Extra fields are ignored. Values use the device’s units and step size."
          ]
        },
        {
          "heading": "Parameter",
          "paragraphs": [
            "capacitance: 0–1 F in 0.000000001-F steps. For example, 0.000001 means 1 μF."
          ]
        },
        {
          "heading": "Examples",
          "code": "1e-06\n{\"capacitance\":1e-06}"
        }
      ]
    },
    {
      "name": "Inductor",
      "group": "Electro Energetics",
      "description": "inductance: 0–1 H in 0.000000001-H steps. For example, 0.001 means 1 mH.",
      "example": "0.001",
      "sections": [
        {
          "heading": "Usage",
          "paragraphs": [
            "Send a value or full or partial JSON. Extra fields are ignored. Values use the device’s units and step size."
          ]
        },
        {
          "heading": "Parameter",
          "paragraphs": [
            "inductance: 0–1 H in 0.000000001-H steps. For example, 0.001 means 1 mH."
          ]
        },
        {
          "heading": "Examples",
          "code": "0.001\n{\"inductance\":0.001}"
        }
      ]
    },
    {
      "name": "Creative Battery",
      "group": "Electro Energetics",
      "description": "voltage: target voltage, 0–1000000 V in 0.001-V steps.",
      "example": "230",
      "sections": [
        {
          "heading": "Usage",
          "paragraphs": [
            "Send a value or full or partial JSON. Extra fields are ignored. Values use the device’s units and step size."
          ]
        },
        {
          "heading": "Parameter",
          "paragraphs": [
            "voltage: target voltage, 0–1000000 V in 0.001-V steps."
          ]
        },
        {
          "heading": "Examples",
          "code": "230\n{\"voltage\":230}"
        }
      ]
    },
    {
      "name": "Voltage Regulator",
      "group": "Electro Energetics",
      "description": "voltage: target output voltage, 0–1000000 V in 0.001-V steps. Actual output depends on supply and load.",
      "example": "230",
      "sections": [
        {
          "heading": "Usage",
          "paragraphs": [
            "Send a value or full or partial JSON. Extra fields are ignored. Values use the device’s units and step size."
          ]
        },
        {
          "heading": "Parameter",
          "paragraphs": [
            "voltage: target output voltage, 0–1000000 V in 0.001-V steps. Actual output depends on supply and load."
          ]
        },
        {
          "heading": "Examples",
          "code": "230\n{\"voltage\":230}"
        }
      ]
    },
    {
      "name": "Converter",
      "group": "Electro Energetics",
      "description": "voltage: target voltage, 0–4320 V, rounded to the native 10-V steps. It does not modify stored energy or FE directly.",
      "example": "240",
      "sections": [
        {
          "heading": "Usage",
          "paragraphs": [
            "Send a value or full or partial JSON. Extra fields are ignored. Values use the device’s units and step size."
          ]
        },
        {
          "heading": "Parameter",
          "paragraphs": [
            "voltage: target voltage, 0–4320 V, rounded to the native 10-V steps. It does not modify stored energy or FE directly."
          ]
        },
        {
          "heading": "Examples",
          "code": "240\n{\"voltage\":240}"
        }
      ]
    },
    {
      "name": "Transformer",
      "group": "Electro Energetics",
      "description": "ratio: the numerical ratio shown by the native panel, 0.02–50. Enter 0.5 for 1 / 2; it is rounded to the nearest native ratio preset.",
      "example": "0.5",
      "sections": [
        {
          "heading": "Usage",
          "paragraphs": [
            "Send a value or full or partial JSON. Extra fields are ignored. Values use the device’s units and step size."
          ]
        },
        {
          "heading": "Parameter",
          "paragraphs": [
            "ratio: the numerical ratio shown by the native panel, 0.02–50. Enter 0.5 for 1 / 2; it is rounded to the nearest native ratio preset."
          ]
        },
        {
          "heading": "Examples",
          "code": "0.5\n{\"ratio\":0.5}"
        }
      ]
    },
    {
      "name": "Transformer Core",
      "group": "Electro Energetics",
      "description": "turns: winding turns on this core, an integer from 1 to 100. The opposing core is unchanged; the native circuit updates the combined ratio.",
      "example": "20",
      "sections": [
        {
          "heading": "Usage",
          "paragraphs": [
            "Send a value or full or partial JSON. Extra fields are ignored. Values use the device’s units and step size."
          ]
        },
        {
          "heading": "Parameter",
          "paragraphs": [
            "turns: winding turns on this core, an integer from 1 to 100. The opposing core is unchanged; the native circuit updates the combined ratio."
          ]
        },
        {
          "heading": "Examples",
          "code": "20\n{\"turns\":20}"
        }
      ]
    },
    {
      "name": "Variac",
      "group": "Electro Energetics",
      "description": "ratio: maximum ratio, 0.1–2 rounded to 0.1 steps. Kinetic rotation still controls opening; the effective winding ratio depends on maximum ratio and opening.",
      "example": "1.2",
      "sections": [
        {
          "heading": "Usage",
          "paragraphs": [
            "Send a value or full or partial JSON. Extra fields are ignored. Values use the device’s units and step size."
          ]
        },
        {
          "heading": "Parameter",
          "paragraphs": [
            "ratio: maximum ratio, 0.1–2 rounded to 0.1 steps. Kinetic rotation still controls opening; the effective winding ratio depends on maximum ratio and opening."
          ]
        },
        {
          "heading": "Examples",
          "code": "1.2\n{\"ratio\":1.2}"
        }
      ]
    },
    {
      "name": "Redstone Variac",
      "group": "Electro Energetics",
      "description": "ratio: maximum ratio, 0.1–2 rounded to 0.1 steps. Redstone still controls opening.",
      "example": "1.2",
      "sections": [
        {
          "heading": "Usage",
          "paragraphs": [
            "Send a value or full or partial JSON. Extra fields are ignored. Values use the device’s units and step size."
          ]
        },
        {
          "heading": "Parameter",
          "paragraphs": [
            "ratio: maximum ratio, 0.1–2 rounded to 0.1 steps. Redstone still controls opening."
          ]
        },
        {
          "heading": "Examples",
          "code": "1.2\n{\"ratio\":1.2}"
        }
      ]
    },
    {
      "name": "High Voltage Switch",
      "group": "Electro Energetics",
      "description": "connected: true requests closure; false opens. Uses native movement and arcing, so requested closure does not mean immediate electrical connection. External redstone can override the request. The setting persists after the channel deactivates; send false to open.",
      "example": "true",
      "sections": [
        {
          "heading": "Parameter",
          "paragraphs": [
            "connected: true requests closure; false opens. Uses native movement and arcing, so requested closure does not mean immediate electrical connection. External redstone can override the request. The setting persists after the channel deactivates; send false to open."
          ]
        },
        {
          "heading": "Examples",
          "code": "true\n{\"connected\":false}"
        }
      ]
    },
    {
      "name": "High Voltage Capacitor",
      "group": "Electro Energetics",
      "description": "capacitance: 0–1 F in 0.000000001-F steps. For example, 0.000001 means 1 μF.",
      "example": "1e-06",
      "sections": [
        {
          "heading": "Usage",
          "paragraphs": [
            "Send a value or full or partial JSON. Extra fields are ignored. Values use the device’s units and step size."
          ]
        },
        {
          "heading": "Parameter",
          "paragraphs": [
            "capacitance: 0–1 F in 0.000000001-F steps. For example, 0.000001 means 1 μF."
          ]
        },
        {
          "heading": "Examples",
          "code": "1e-06\n{\"capacitance\":1e-06}"
        }
      ]
    },
    {
      "name": "Thruster, Creative Thruster, and Ion Thruster",
      "group": "Create Propulsion",
      "mod": "Create Propulsion: Simulated",
      "description": "throttle is the drive input from 0 to 1. The active channel controls it and releases it back to redstone when the signal ends. An attached CC computer has priority.",
      "example": "0.6",
      "sections": [
        {
          "heading": "Usage",
          "paragraphs": [
            "JSON can include only the fields to change."
          ]
        },
        {
          "heading": "Parameters",
          "paragraphs": [
            "throttle is the drive input from 0 to 1. The active channel controls it and releases it back to redstone when the signal ends. An attached CC computer has priority."
          ]
        },
        {
          "heading": "Example",
          "code": "0.6\n{\"throttle\":0.6}"
        }
      ]
    },
    {
      "name": "Solid Fuel Thruster",
      "group": "Create Propulsion",
      "mod": "Create Propulsion: Simulated",
      "description": "throttle = 0 disables drive. Values above 0 enable drive and follow native solid-fuel combustion. Redstone resumes when the signal ends. An attached CC computer has priority.",
      "example": "1",
      "sections": [
        {
          "heading": "Usage",
          "paragraphs": [
            "JSON can include only the fields to change."
          ]
        },
        {
          "heading": "Parameters",
          "paragraphs": [
            "throttle = 0 disables drive. Values above 0 enable drive and follow native solid-fuel combustion. Redstone resumes when the signal ends. An attached CC computer has priority."
          ]
        },
        {
          "heading": "Example",
          "code": "1\n{\"throttle\":0}"
        }
      ]
    },
    {
      "name": "Vector, Liquid Vector, and Creative Vector Thrusters",
      "group": "Create Propulsion",
      "mod": "Create Propulsion: Simulated",
      "description": "x and y are local horizontal and vertical nozzle deflection. Each ranges from -1 to 1 in native steps of 1/15. Use 0.4,-0.2 or [0.4,-0.2]. Either axis can be written alone. The target persists until another command or a native wireless input changes it. throttle is the drive input from 0 to 1. The active channel controls it and releases it back to redstone when the signal ends. An attached CC computer has priority.",
      "example": "[0.4,-0.2]",
      "sections": [
        {
          "heading": "Usage",
          "paragraphs": [
            "JSON can include only the fields to change."
          ]
        },
        {
          "heading": "Parameters",
          "paragraphs": [
            "x and y are local horizontal and vertical nozzle deflection. Each ranges from -1 to 1 in native steps of 1/15. Use 0.4,-0.2 or [0.4,-0.2]. Either axis can be written alone. The target persists until another command or a native wireless input changes it.",
            "throttle is the drive input from 0 to 1. The active channel controls it and releases it back to redstone when the signal ends. An attached CC computer has priority."
          ]
        },
        {
          "heading": "Example",
          "code": "0.4,-0.2\n[0.4,-0.2]\n{\"x\":0.4,\"y\":-0.2,\"throttle\":0.6}\n{\"y\":0}"
        }
      ]
    },
    {
      "name": "Redstone Transmission",
      "group": "Create Propulsion",
      "mod": "Create Propulsion: Simulated",
      "description": "mode selects direct (0) or incremental (1) operation. The original inputs continue to select the gear.",
      "example": "incremental",
      "sections": [
        {
          "heading": "Usage",
          "paragraphs": [
            "JSON can include only the fields to change."
          ]
        },
        {
          "heading": "Parameters",
          "paragraphs": [
            "mode selects direct (0) or incremental (1) operation. The original inputs continue to select the gear."
          ]
        },
        {
          "heading": "Example",
          "code": "incremental\n{\"mode\":\"direct\"}"
        }
      ]
    },
    {
      "name": "Stock Mailbox",
      "group": "AFN",
      "anchor": "stock-query-device",
      "description": "Attribute queries, including those combined with an item list, require a directly attached container. Logistics networks accept item lists only. Auto checks a linked network first. Select Local to use attributes.",
      "example": "iron_ingot,copper_ingot",
      "sections": [
        {
          "heading": "Sources and filters",
          "paragraphs": [
            "Scan opens on the attached inventory when available. The bag shows your inventory. Search the item list for anything missing from both.",
            "The item list and attribute rows are independent. Count a stack once if its item is listed or it matches any attribute row.",
            "Click an item below to add or remove it. Search by name or ID.",
            "Right-click an item below or click a listed item to inspect its attributes. All terms in a row must match. Click a term to invert it or right-click to remove it. Keep at least one positive term per row. You can test whether an item was renamed, but cannot specify a name or item in an attribute row.",
            "Click the clipboard at the bottom left to import a short query or JSON. Right-click to open the current query. Preview, copy or apply it in the editor.",
            "Drag items into the Query frequency slots on the Send tab to set stock.ask. Use stock.reply on the block. Send a query to the first frequency and read the reply on the second. Avoid overlapping wildcards. Long signal extends incoming range only."
          ],
          "code": "iron_ingot,copper_ingot"
        },
        {
          "heading": "Short form",
          "paragraphs": [
            "With the default settings, 65 iron ingots and 32 copper ingots give 65,32. Append |total for 97.",
            "Separate item names, paths or IDs with commas. Start an attribute row with a semicolon. Join its terms with &&. Use ! to invert an attribute, ? to reuse the saved query and a single | for options."
          ],
          "code": "{\"items\":[\"minecraft:iron_ingot\",\"minecraft:copper_ingot\"]}"
        },
        {
          "heading": "Combine items and attributes",
          "paragraphs": [
            "This counts saplings from mods other than Create, including vanilla saplings. Use # for tags, @ for mod IDs and attr: for Create attributes. A comma or || can also separate alternatives."
          ],
          "code": "#saplings&&!@create|container|total"
        },
        {
          "heading": "JSON requests",
          "paragraphs": [
            "items is a single list of alternatives. Each all in conditions defines one attribute row. The result is their union. Supplying either field replaces the entire selection.",
            "Use tags, mod IDs or Create attributes inside all. Parameterized attributes accept a single exported dynamic filter entry. Set inverted to true to invert it. Item names and IDs belong only in items."
          ],
          "code": "{\"conditions\":[{\"all\":[\"#minecraft:saplings\",\"!@create\"]}],\"source\":\"container\",\"quantity\":\"total\"}"
        },
        {
          "heading": "Items and attributes",
          "paragraphs": [
            "With 5 oak saplings, 3 spruce saplings and 7 oak logs, list oak logs and add a row for saplings. The total is 15."
          ],
          "code": "oak_log;#saplings&&!@create|container|total"
        },
        {
          "heading": "An item list and three rows",
          "paragraphs": [
            "List iron ingots and use three attribute rows for saplings, edible items from Create, and oak logs. A stack matching several criteria counts once."
          ],
          "code": "iron_ingot;#saplings;@create&&attr:consumable;#oak_logs|container|total"
        },
        {
          "heading": "Equivalent JSON",
          "paragraphs": [
            "auto prefers a linked logistics network. network accepts only the item list. Choose container for attribute rows or a combination of items and attributes."
          ],
          "code": "{\"items\":[\"minecraft:iron_ingot\"],\"conditions\":[{\"all\":[\"#minecraft:saplings\"]},{\"all\":[\"@create\",\"attr:consumable\"]},{\"all\":[\"#minecraft:oak_logs\"]}],\"source\":\"container\",\"quantity\":\"total\"}"
        },
        {
          "heading": "Logistics network",
          "paragraphs": [
            "Return the combined number of iron and copper ingots in the logistics network."
          ],
          "code": "{\"items\":[\"minecraft:iron_ingot\",\"minecraft:copper_ingot\"],\"source\":\"network\",\"quantity\":\"total\"}"
        },
        {
          "heading": "Format and quantity",
          "paragraphs": [
            "format selects array for ordered numbers, json for item rows or map for key-value pairs. In json and map, names uses display names when true and IDs when false.",
            "quantity selects count for item counts, groups for stacks rounded up per item or total for one combined item count.",
            "Arrays list explicit items in query order, including zeroes, then other matches by registry ID. Stacks are rounded up after counting each item type."
          ],
          "code": "iron_ingot,brass_ingot|network|groups|map|names"
        },
        {
          "heading": "Save settings",
          "paragraphs": [
            "A request normally runs once. Add save or \"save\":true to store the settings and query now. With save, interval accepts 20–72000 whole ticks or 0 to turn off periodic reads.",
            "Send ?|save|interval=0 to turn off the timer and query once more."
          ],
          "code": "{\"conditions\":[{\"all\":[\"#minecraft:saplings\",\"!@create\"]}],\"source\":\"container\",\"quantity\":\"total\",\"save\":true,\"interval\":40}"
        },
        {
          "heading": "When a reply is sent",
          "paragraphs": [
            "If a board is protected, a single sender identity must have write access to all protected boards to save. Frequencies, network binding, long signal and output rules stay local.",
            "Powered text triggers one read. Change the text or switch off and back on to repeat it. Plain power keeps its usual behavior. Local output and strength rules apply. Replies default to two ticks at the triggering strength. Up to 16 requests can wait in line. Further requests are rejected while full.",
            "Listed items out of stock report zero. For an attribute-only query with no matches, map returns {}, json an empty list, and array or total returns 0. Network stock can lag by about 20 ticks.",
            "All attribute rows share a limit of 32 terms and 8192 bytes of compact storage. Exact items, custom names and creative tabs cannot be used in attribute rows. Put a tag or mod check before a recipe check.",
            "Select up to 256 item types. Arrays allow 128 values. A list or map that exceeds the channel limit returns an overflow notice. The default message limit is 1024 characters."
          ],
          "code": ""
        }
      ]
    },
    {
      "name": "Factory Gauge",
      "group": "Create",
      "description": "Configure one linked quadrant through the mailbox. A hidden terminal cannot replace this connection.",
      "example": "{\"item\":\"minecraft:iron_ingot\",\"count\":32,\"unit\":\"items\",\"address\":\"A\"}",
      "fields": "count, unit, item, address, inputs, output, interval, clear_promises, paused",
      "sections": [
        {
          "heading": "Choose a quadrant",
          "paragraphs": [
            "Mount both devices on the same plane, facing the same way and less than 16 blocks apart. Set the gauge item. Right-click the desired quadrant, choose Add new connection, then right-click the mailbox. Click the name at the top of the mailbox to select a position and quadrant or switch back to Attached block.",
            "Each mailbox can link to 64 quadrants and operates on one at a time.",
            "Transfers stop when the link breaks. After reconnecting, select the gauge again. For a locked network, the owner must install their authorization board and configure the mailbox."
          ]
        },
        {
          "heading": "Target and address",
          "paragraphs": [
            "Choose Auto Output. A number changes the target and keeps its unit. Send 32 items or 2 stacks to set both. count accepts 0 to 100. Zero only monitors stock.",
            "Use items or stacks for unit. item accepts an ID or item name. address takes up to 25 characters. An empty string clears the address. Omitted fields stay unchanged.",
            "Standard, Modulating and Directional Mailboxes can write. Only the standard mailbox can read."
          ],
          "code": "{\"item\":\"minecraft:iron_ingot\",\"count\":32,\"unit\":\"items\",\"address\":\"A\"}"
        },
        {
          "heading": "Pause and resume",
          "paragraphs": [
            "Send pause or resume, or use paused=true or paused=false. Resume releases only this mailbox's pause. Other redstone inputs still apply."
          ],
          "code": "{\"paused\":true}"
        },
        {
          "heading": "Ingredients and promises",
          "paragraphs": [
            "Supply one inputs amount per existing ingredient in input_slots order, sorted by X, Y, Z and quadrant. Each amount and output accept 1 to 64. Active crafting recipes protect their item, ingredients and yield.",
            "Quadrants are ordered top left, top right, bottom left, bottom right. This example uses two existing inputs, consumes 2 and 1, expects 4 items and sets a 5-minute expiry.",
            "Set interval to -1 for no expiry, 0 for 30 seconds or 1 to 30 for minutes. clear_promises=true clears promises for the current item across the network, or only on this gauge in restocker mode. This can cause duplicate orders. Send it separately from an item change.",
            "To change restocking settings, the ingredient gauges must be loaded. Their locked networks require the same owner authorization."
          ],
          "code": "{\"inputs\":[2,1],\"output\":4,\"interval\":5}"
        }
      ],
      "anchor": "factory-gauge-write"
    }
  ]
};
