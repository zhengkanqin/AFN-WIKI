[中文](./README.zh-CN.md) · [AFN Wiki](https://zhengkanqin.github.io/AFN-WIKI/index.en.html) · [Lua reference](./FUNCTIONS.en.md)

# AFN · Advanced Frequency Network

**AFN 2.2.0 · Minecraft 1.21.1 · NeoForge · Create 6.0.0+**

[First circuit](https://zhengkanqin.github.io/AFN-WIKI/index.en.html#quickstart) · [Device lookup](https://zhengkanqin.github.io/AFN-WIKI/index.en.html#data-io) · [Stock and logistics](https://zhengkanqin.github.io/AFN-WIKI/index.en.html#stock-mailbox) · [Bridge displays](https://zhengkanqin.github.io/AFN-WIKI/index.en.html#bridge) · [Data module](https://zhengkanqin.github.io/AFN-WIKI/index.en.html#channel-data) · [Tickets](https://zhengkanqin.github.io/AFN-WIKI/index.en.html#ticketing) · [Rail trading](https://zhengkanqin.github.io/AFN-WIKI/index.en.html#trade) · [Server integration](https://zhengkanqin.github.io/AFN-WIKI/index.en.html#server-api) · [Server commands](https://zhengkanqin.github.io/AFN-WIKI/index.en.html#afn-commands)

> Examples may have been tested on a demo build or an older version of AFN. Features and commands may differ in your version. [Official releases · CurseForge](https://www.curseforge.com/minecraft/mc-mods/create-advanced-frequency-network)

Install AFN on client and server. Create is required. CC:Tweaked, Synaxis, Xaero World Map, FTB Chunks, Aeronautics, Create: Connected and other integrations contribute features when their corresponding mods are installed.

## Wireless redstone

### Pair two Redstone Links

1. Right-click a Frequency Board and enter `factory.line_1.motor`.
2. Put it in a Create Redstone Link frequency slot. The other slot must also match at both ends; ordinary items can still be the second frequency.
3. Power the sender. A selector such as `factory.*.motor` can address several receivers.
4. Use a Mailbox or Bridge to carry data, and an Authentication Board to restrict access.

Hover over a board in a container and press **Space** to edit it. Setting a frequency leaves the board in your inventory.

### Addressing, authentication and long signals

Dots separate levels. One board stores its main address and up to five aliases, with OR / AND reception rules.

| Sender selector | Meaning | Example |
| --- | --- | --- |
| `?` | One character in one level | `line_?.motor` |
| `*` | Any characters within one level | `factory.*.motor` |
| `**` | Zero or more levels; occupies its own level | `factory.**.motor` |
| `[A-C]` | One character from a set / range | `factory.line_[A-C]` |
| `!` | Exclude current-level entries | `factory.*.!private!test` |

**Senders use selectors; receivers use literal addresses.** A sender named `depot` targets only `depot`. Use `depot.**` to include addresses such as `depot.room.gate`. Pairs containing AFN boards match independently of slot order, while both slots still have to match. Plain Create item pairs keep their original order.

Authentication Boards add an Owner, shared read / write access, a hidden authentication frequency and an installation lock. Matching the public frequency does not bypass authentication. Regular boards have no Owner restriction; interfaces and goggles reveal only information the player may read.

Long signals are off by default. Enable them at both ends with valid Authentication Boards for unlimited distance **within one dimension** and on-demand wake-up of unloaded endpoints. Quota counts devices per Owner: the default is 15 devices, and several channels for the same Owner on one device share one unit. Server settings may change the limits. Bridges use actual boards in channel slots rather than a separate board on the Bridge body.

While a train is stopped at a station, hold a positive long signal on the current schedule step or a registered onboard receiver to keep the carriages and transfer interfaces loaded. Switch it off once transfer finishes. [Loading and unloading a stopped train](./index.en.html#train-long-signal)

## Mailboxes and channels

### Frequency, value and strength

Frequencies pair senders with receivers. A channel holds text, a boolean, a number or an array of numbers, plus a strength from 0 to 15. Writing the value alone does not send a signal. Devices such as bridges can reference other channels by name.

### Mailboxes

Mailboxes transmit both strength and content using the same frequency rules. Choose Receive, Transmit or Transceive mode; Transceive does not directly retransmit incoming signals. Right-click to configure the mode and content. Directional Mailboxes receive according to incidence angle; Modulating Mailboxes change received strength with sender distance.

### Send your first message

1. Place two regular Mailboxes and install a board set to `workshop.notice` in each one's frequency slot. Keep the other frequency slot identical at both ends too.
2. Right-click the sender, choose Transmit, enter `Warehouse online` and confirm. Set the other Mailbox to Receive.
3. Power the sender with redstone. The receiver receives both strength and content; open its configuration to see `Warehouse online`.
4. Edit the content and activate again to send another message. Enable Activate on Edit if submitting an edit should send it immediately.

Turning the sender off leaves the last message in the receiver.

### Channel output syntax

Output syntax extracts, converts or calculates an outgoing value without changing its stored source. A single `${...}` expression preserves its type; mixing expressions and text produces text.

```text
${number($[0])}
Stock: ${$.items[0].count}
{"deposit_positions_absolute":[[${$[0]},${$[1]},${$[2]}]]}
```

Mailboxes / hidden terminals use `$` for received content; use `$[0]` to obtain an entire plain-text message. Bridges use `${ChannelName}` or function argument `$.ChannelName` for local channels. Array indexes start at **0**. Self-references read raw input; other channels expose their effective output.

The table covers all **33 functions**, followed by input, expression and output examples.

| Task | Functions |
| --- | --- |
| Missing values / types | `default`, `exists`, `type`, `size` |
| Conversion | `number`, `unit_number`, `text`, `boolean`, `json`, `game_time` |
| Arrays | `sum`, `avg`, `min`, `max`, `join` |
| Text | `substr`, `contains`, `starts_with`, `ends_with`, `replace`, `split`, `trim`, `lower`, `upper` |
| Arithmetic | `add`, `sub`, `mul`, `div`, `round`, `clamp` |
| Branches | `if(test,yes,no)`, `switch(value,match,result,...[,default])` |
| Signal to data | `strength($)` or `strength($.ChannelName)` |

```text
${add($.Fuel1,$.Fuel2,$.Fuel3)}
${number($.Stress[0])}
${if($.Enabled,"Running","Stopped")}
${switch($.Mode,0,"Stop",1,"Forward","Unknown")}
${strength($.Sensor)}
```

| Example input | Expression | Output |
| --- | --- | --- |
| `Fuel1=2`, `Fuel2=3`, `Fuel3=5` | `${add($.Fuel1,$.Fuel2,$.Fuel3)}` | `10` |
| `"1,234,211 su"` | `${number($[0])}` | `1234211` |
| `Enabled=true` | `${if($.Enabled,"Running","Stopped")}` | `Running` |
| `Mode=1` | `${switch($.Mode,0,"Stop",1,"Forward","Unknown")}` | `Forward` |
| Received strength `7` | `${strength($)}` | `7` |

Text-match example: `${switch($.Mode,"Forward","Running","Stop","Idle","Unknown")}` returns `Running` for `Mode="Forward"`. The full function cards list input, output and limits for every function.

In these examples, Fuel and Mode are native numeric channels, Enabled is Boolean, and Stress is text. `add` accepts multiple arguments. Scalar functions accept single-value channels and one-item JSON arrays without `[0]`, for example `${number($.Stock)}`. Larger arrays require selection or aggregation; structural and collection functions retain arrays. `number` extracts the first number and removes its grouping commas: `1,234,211 su` becomes `1234211`. `if` requires a Boolean condition; `switch` distinguishes numbers from text. Both evaluate only the selected result branch. See AFN WIKI for exact argument rules, JSON paths and copyable examples.

### Activation and power

Mailboxes, Stock Mailboxes and Bridges expose their applicable timers, activate-on-edit, activation conditions and output-strength settings. Value changes and activation are separate until the corresponding option is enabled.

For a Mailbox value of `{"temperature":32,"ready":true}`, test its fields:

```text
${$.temperature} >= 30 & ${$.ready} = true
```

Bridges can also reference channel names, for example `${Temperature} >= 30 & ${Enabled} = true`. Wireless content received by a Mailbox does not trigger its condition or activate-on-edit pulse.

Conditions support comparisons, `&` / `&&`, `||` and parentheses; blank disables them. Output power accepts numbers or output syntax and clamps to 0–15. Blank follows the triggering source; local automatic activation without external power uses 15. A regular Mailbox power rule can convert original input power with `${strength($)}`. Hidden terminals can read it in content output syntax, but their current power field rejects that self-reference. Bridge activation / power rules prevent self-power feedback and should read an independent input channel.

## Reading and controlling devices

### Device guide

Sneak-right-click with a Wrench to remove AFN blocks.

| Device | Purpose |
| --- | --- |
| Frequency / Authentication Boards | Addresses, aliases, matching and permissions |
| Mailbox, Directional / Modulating Mailboxes | The standard mailbox reads and writes device data. Directional and modulating receivers support manual or automatic output only. |
| Logistics Mailbox | Request item lists from a bound Create logistics network |
| Stock Mailbox | Count items on the list or matching any attribute row. All attributes in a row must match. Networks support the item list only. |
| Bridge | Expandable screen with channels, redstone, Synaxis and CC:T interfaces |
| Hidden Channel Configurator | Add receivers to non-AFN faces; weakly activate their host and write to devices |
| Dynamic Filter | Replace installed filter rules or replenish passage quotas remotely |
| Portable Map Channel Terminal | Send coordinates, save locations and broadcast targets |
| Channel Pager | Conversations, unread alerts, ringtones, avatars and mapped phrases |
| Blueprint Frequency Editor | Search / edit blueprint frequencies, authorize boards and bulk-edit text |
| Mold Workbench, Ticket Die, Ticket Validator, Auth Card Reader, Identity Pillar | Issue / validate tickets and turn authorized interactions into redstone |

### Automatic Read

Auto Read and Auto Output use the selected target. Choose one mode and select at least one reading for Auto Read.

One selection keeps the original text; multiple selections produce JSON. Keys use field names where possible, such as `Total`, read with `${$.Total}`. Duplicate names gain a source prefix; spaces and punctuation become underscores. Numbers, booleans and valid JSON objects or arrays keep their types; other content becomes a string. Combined output exceeding 1024 characters or 4096 bytes becomes `{"error":"content_limit"}` instead of truncated JSON.

| Source block | Available data |
| --- | --- |
| Aeronautics Nameplate (all colours) | Text displayed on the plate |
| Packager | Last parcel address, contents (item ID and count per occupied slot), and a per-machine sequence. Successful unpacking or arrival at the output tray counts once. Activate on change queues each parcel, including identical ones, even when reading only its address. |
| Aeronautics Navigation Table | Current world coordinates of the table center (including on Sable), target world coordinates (empty without a target), distance and estimated arrival time |
| Speedometer / Stressometer | RPM; stress bar, percentage, current / total / remaining stress |
| Smart Observer / Stockpile Switch | Matching item / fluid counts or lists; inventory fill level |
| Nixie Tube; Belt / Depot | Displayed content; transported item names |
| Cuckoo Clock; Train Station / Observer; Elevator Contact | Time; train details / names; current floor |
| [Factory Gauge](#factory-gauge) | Select a linked quadrant to read stock, requests and settings |
| Seat | Passenger name |
| Stock Ticker / Stock Link | The logistics network's AFN name |
| Cannon Mount / Fixed Cannon Mount | Ordinary mount actual local yaw, pitch and assembly state; fixed mount integer angle settings within ±45 degrees |
| Crafts & Additions Accumulator | Exact integer FE for stored energy, total/remaining capacity; percentage or progress bar |
| Diesel Generators engines, Chemical Turret, Burner and Pumpjack Hole | Engine actual RPM/direction/running/current SU capacity and fuel; turret angles/spraying/fluid; Burner valve/heat/output; oil reserves in B |
| Flight Control Navigation Terminal (0.8.3+) | Current waypoint number (starting at 1), target world coordinates x,y,z, and current leg completion percentage 0–100 |
| NetMusic: Music Player / Megaphone | Track metadata, playback, estimated progress and lyrics; stream address, name, range and broadcast state |

Flight mods add altitude, velocity, angle, sensor, navigation and gas readings. Availability depends on the block and installed mods; AFN WIKI and the in-game manual list the actual sources.
All three Flight Control navigation readings can be selected together. Coordinates are empty without a valid target; follow, indefinite orbit and other states without a defined leg completion rate return no progress value.

#### Factory Gauge

A block can hold four gauges. Link a specific quadrant. A mailbox cannot be attached to the gauge itself. Mount both devices on the same plane, facing the same way and less than 16 blocks apart. Set the gauge item. Right-click the desired quadrant, choose Add new connection, then right-click the mailbox. Click the name at the top of the mailbox to select a position and quadrant or switch back to Attached block. Each mailbox can link to 64 quadrants and operates on one at a time.

Standard mailboxes can read and write. Modulating and directional mailboxes can only write. Hidden terminals cannot use this link. One field returns a value, multiple fields return JSON.

- name gives the localized item name and item gives its ID. count and unit store the target setting. target_items converts it to items. stock is on hand, promised is in transit and missing is the remaining shortage after both.
- satisfied checks stock alone. promised_satisfied also counts deliveries in transit. paused reports the combined pause state. waiting indicates a network wait and unloaded counts unloaded links.
- address, output and interval give the address, expected yield and promise expiry. input_slots lists sources in the same order as the quantities in inputs. crafting and restocker report crafting and restocking modes.

For a target of 32, selecting stock, promised and missing can return `{"stock":12,"promised":4,"missing":16}`.

Choose Auto Output. A number changes the target and keeps its unit. Send 32 items or 2 stacks to set both. count accepts 0 to 100. Zero only monitors stock. Use items or stacks for unit. item accepts an ID or item name. address takes up to 25 characters. An empty string clears the address. Omitted fields stay unchanged.

```json
{"item":"minecraft:iron_ingot","count":32,"unit":"items","address":"A"}
```

Send pause or resume, or use paused=true or paused=false. Resume releases only this mailbox's pause. Other redstone inputs still apply.

Supply one inputs amount per existing ingredient in input_slots order, sorted by X, Y, Z and quadrant. Each amount and output accept 1 to 64. Active crafting recipes protect their item, ingredients and yield. Quadrants are ordered top left, top right, bottom left, bottom right. This example uses two existing inputs, consumes 2 and 1, expects 4 items and sets a 5-minute expiry.

```json
{"inputs":[2,1],"output":4,"interval":5}
```

Set interval to -1 for no expiry, 0 for 30 seconds or 1 to 30 for minutes. clear_promises=true clears promises for the current item across the network, or only on this gauge in restocker mode. This can cause duplicate orders. Send it separately from an item change.

Transfers stop when the link breaks. After reconnecting, select the gauge again. For a locked network, the owner must install their authorization board and configure the mailbox. To change restocking settings, the ingredient gauges must be loaded. Their locked networks require the same owner authorization.

### Automatic Output

Display targets receive text. Machine targets accept a plain primary value or JSON. Hidden terminals can write to their host block. They cannot link to Factory Gauges.

| Target | Example payload | Result |
| --- | --- | --- |
| [Factory Gauge](#factory-gauge) | `2 stacks` | Set the linked quadrant’s stock target to two stacks |
| Nixie Tube / Display Board | `Warehouse online` | Display text; boards also support segment widths, colors and cycling |
| Rotation Speed Controller | `128` or `{"speed":128}` | Set target RPM |
| Cannon Mount / Fixed Cannon Mount | `{"target":[100,64,200],"fire_count":1}` | Aim directly at integer world coordinates and fire, or set `yaw/pitch`. Ordinary mounts support decimals and full-circle headings, turn at each input speed (bottom for yaw, side for pitch), and reject the whole command if an axis that must turn has no effective RPM. Inactivity releases control and cancels pending shots. Fixed mounts retain integer ±45-degree settings. Neither compensates ballistics |
| Crafts & Additions Electric Motor | `-64` or `{"speed":64,"direction":"reverse"}` | Set integer RPM/direction; 0 stops. Range, power and redstone shutoff follow the motor's own rules |
| Diesel Generators engines and Powered Engine Shaft | `1` or `{"direction":"counter_clockwise"}` | Change direction for modular groups / engines on a shared shaft |
| Diesel Generators Chemical Turret | `{"yaw":90,"pitch":-20,"spray":true}` | Smooth aiming and sustained spraying; send `{"spray":false}` to stop |
| Diesel Generators Burner and Pumpjack Crank | `{"burn_rate":0.5}`; `{"size":"large"}` | Set valve opening 0–1; change crank size |
| Packager | `{"items":[{"id":"minecraft:apple","count":4}]}` | Package the requested items |
| Frogport / Postbox | `{"address":"Dock"}` | Set a package address |
| Stock Ticker / Stock Link | `{"network":"main"}` | Join a named logistics network |
| Mechanical Saw / Basin | `{"result":"minecraft:apple"}` | Filter recipes by output; ingredients and process conditions still apply |
| Mechanical Arm | `{"deposit_positions_absolute":[[120,64,-30]]}` | Replace reachable deposit locations |
| Sequenced Gearshift | Program text or `steps` JSON | Replace its instructions |
| Note Block, NetMusic Megaphone and addon devices | Their documented fields | Adjust sound / playback and machine settings |

Arm fields `take_positions` / `deposit_positions` are **relative to the arm**; `_absolute` fields are world coordinates. Providing either list for one side replaces that side's targets; an omitted side stays unchanged. Busy arms apply position changes after becoming empty-handed. Item result filters accept IDs, paths and item names resolved by AFN.

#### Dynamic Filters

Dynamic Filters receive rules while installed in filtering slots, not while carried. Rules support names, IDs, tags and Create attributes. Empty rules pass nothing; valid documents replace all rules, and invalid documents retain the previous configuration.

```text
{Apple, Bread}
tag:minecraft:logs
mode:disj
```

A stock Map with quantities selects quota mode. Passing items consumes the remaining quantities; rewriting rules resets them:

```text
{minecraft:apple:2, minecraft:bread:1, #minecraft:logs:5}
```

### NetMusic

Music Player readings can be selected individually: playback state, title, artists, translated title, duration, elapsed time, remaining time, progress, current lyric, full lyrics, song source, looping, redstone state, VIP status, read-only status and disc presence. One selection keeps its original output; multiple selections produce JSON. Unselected readings are not sampled and do not request lyrics.

Times use seconds and progress uses percent from 0 to 100. Elapsed time, remaining time and progress are estimates from the server countdown, not precise audio playback time. Lyrics apply only to supported NetEase Cloud Music tracks and are fetched asynchronously and cached only when selected. Unavailable or missing lyrics produce an empty value. Full lyrics exceeding 1024 characters or 4096 bytes return “Lyrics exceed the channel length limit” rather than truncated lyrics.

```json
{"Title":"Example Track","Artists":"Example Artist","Playing":true,"Progress":25}
```

Megaphones still expose their stream address, name, range and broadcast state. Automatic Output configures `state`, `source`, `name` and `range`.

## Stock and logistics

| Device | Use |
| --- | --- |
| Stock Mailbox | Pick items or attributes. Click a term to invert it. Preview shorthand or JSON in the bottom bar before applying it. |
| Logistics Receiving Mailbox | Tune to a Create network and configure the AFN frequencies. Activate with an item list to place an order. |

For 65 iron and 3 copper ingots, array output is `65,3` in Items mode and `2,1` in Stacks mode. Total sends `68`, or `65` with copper excluded. Reference this reading with `$` in conditions and output syntax.

Send `iron_ingot,copper_ingot` to the trigger frequency to read both items once. Send `iron_ingot|save` to save a selection and query it now. Read the reply on the separate outer-slot frequency. [Short options and JSON fields](index.en.html#stock-query)

Use [JSON attribute filters](index.en.html#stock-attributes) to count only matching items, such as damaged tools. Large requests run across multiple ticks and return a complete result.

## Device guides

### Bridge

Place bridges facing the same way in a solid rectangle. Sneak-right-click to configure and right-click to interact. Each channel can occupy a separate rectangular region larger than 4 × 4.

| Mode | Presentation |
| --- | --- |
| Default / Text | Content and configured choice buttons |
| Switch | Scalar / array components, including Boolean text and 0/1 |
| Bar | Adaptive vertical / horizontal bars with names and ranges |
| Gauge | Adaptive centered instrument layouts |
| Map | Xaero / FTB Chunks / AFN terrain or grid; multiple points, named lines / areas, favorites, entities and dynamic rotation |
| Logistics | Independent item / count / address groups to select and send |
| Stock | Item icons and counts from Stock JSON / Map |
| Dialogue | Pager messages, latest-only / scrollable history and simple replies |

Configure titles, standby labels, interaction, confirmation, controls, background and other foreground colors separately. “Display Output Syntax” presents derived output and disables screen editing. `.bridge` files include settings, data and screen regions. Import skips invalid or overlapping regions.

Map scroll zooms around the focused point, middle-drag pans, and recenter restores a useful view. Pending edits retain the view until confirmation. Submitted / external coordinates and device motion trigger a fit only when either point leaves the canvas. GUI entity options control whether screen buttons exist; nearby clicks snap to enabled targets.

#### Map data formats

Coordinates are world `x,y,z`. A single point may be `0,64,0`; multiple points accept flat groups of three such as `0,64,0,32,64,16`, or nested arrays:

```json
[[0,64,0],[32,64,16]]
```

A named point may use `{"name":"Warehouse","position":[0,64,0]}` or separate `x`, `y`, `z` fields. Points, lines and areas can appear alone or together, with each `name` displayed on the map:

```json
{
  "points":[{"name":"Warehouse","color":"#FF7043","text_color":"#FFE0B2","position":[0,64,0]}],
  "lines":[{"name":"Route","color":"#66BB6A","text_color":"#DCE775","points":[[0,64,0],[32,64,16]]}],
  "areas":[{"name":"Work zone","color":"#42A5F5","text_color":"#B3E5FC","points":[[0,64,0],[32,64,0],[32,64,16]]}]
}
```

`color` sets geometry color and `text_color` sets label color. Prefer `#RRGGBB`; omitted fields use the corresponding Bridge colors. Shape vertices inherit their shape's colors unless explicitly overridden. `#RGB`, `0xRRGGBB`, decimal RGB integers and `[r,g,b]` are also accepted.

Lines need two or more vertices; areas need three or more, connected in the given order. `polygons` aliases `areas`; both `lines` and `areas` accept multiple shapes. When lines or areas exist, the device-to-target connection setting is ignored while defined geometry still renders. Lower-right coordinates and distance use the first point and the device itself.

Clicking still replaces channel data with **one coordinate**, rather than appending to the original geometry. Nearby clicks snap to displayed points, including line and area vertices.

### Dashpanels modules

Find the modules under **AFN Modules** at the bottom of the Dashpanels tab. Place them on a panel and open properties with a Panel Wrench. Each module uses its two frequency slots in Panel Link. Hover its item and hold **V** to open the native Wiki page for its functions and settings.

#### Control sliders

Standard, long, horizontal and long horizontal sliders use 3×5, 3×10, 5×3 and 10×3 panel pixels. Long variants match the large radar's diameter.

Sliders send a number between their bounds, defaulting to 0–100. Integer output rounds the value; signal strength defaults to 15 and is limited to 0–15. Pulse on change is enabled by default: operating the control keeps it active and updates the value continuously, followed by a 2-tick pulse with the final value on release. Activation conditions work independently and keep the signal active while true. Initialization, reloads and configuration changes do not trigger manual-change pulses.

- **Nodes:** Enter `20,50,80`, `[20,50,80]` or channel output syntax. In-range nodes are marked beside the scale. Reaching a node stops the current drag; release and drag again to pass it.
- **Sensitivity:** A lower multiplier gives finer movement. Standard sliders default to 1; long sliders default to 0.4. While holding a slider with the right mouse button, scroll for fine adjustment at half the configured sensitivity, ignoring nodes.
- **Colors:** Configure the slider, needle and scale separately. Node markers use the scale color.

Bounds, strength, conditions, nodes and sensitivity accept channel output syntax. Blank output syntax sends the current number; plain text sends fixed content; expressions containing `${...}` send their result. Invalid expressions or missing sources stop output rather than retaining an old value.

#### Joystick

Dragging sends a two-dimensional `[x,y]` array. Two corner settings bound the X and Y ranges, defaulting to `-1,-1` and `1,1`; integer output is available. Corners, strength, conditions, nodes and output accept channel output syntax.

While holding the joystick, press the attack key to squeeze the trigger. Bind `trigger` separately in Panel Link or on a stripped cable. It outputs the configured strength while pressed and zero when released. Invert trigger swaps these states.

Nodes accept forms such as `0,0` or `[[0,0],[1,1]]`, with `[0,0]` as the default. Memory is off by default: on release, the stick returns at a uniform speed to the nearest node. Enable memory to retain the released position. Pulse on change defaults to on, keeping the control active while operated and sending the final value in a short pulse on release. Blank output syntax preserves the coordinate pair; use `${JoystickName[0]}` and `${JoystickName[1]}` to transform the stick's own coordinates.

#### Gauges and displays

| Module | Function |
| --- | --- |
| Fan / Circular Gauge | Receive one number; configure a name, name visibility, bounds, and background, needle and scale colors. Bounds default to 0–100; out-of-range values hold the needle at an endpoint. The circular gauge takes less space |
| Small / Large Radio | Show the latest pager-format message with its avatar, name and body, or anonymous plain text. Right-click to clear it; configure screen background and text colors. No message leaves the display blank |
| Small / Large Information Board | Display raw channel content; configure screen background and text colors |
| Button / Switch / Push Button | Configure a name, channel content and strength; content and strength accept channel output syntax. Tap the button for a pulse or hold it for continuous output until released. Switches and Push Buttons toggle persistent output on each click. Buttons also support a cap color |
| Channel Placeholder | Receive content and strength for expressions to reference by name throughout the same panel network. Uses one panel grid cell; configure its color |

Colors use `RRGGBB` or `#RRGGBB`. Receivers retain their latest content after activation ends. Hiding a gauge's name does not change name references. Animation follows Dashpanels.

#### Radar and energy columns

Standard and large radars center on the module's world position. They show targets without terrain or automatic zoom. Input accepts one world coordinate `x,y,z`, flat arrays grouped in threes, nested coordinate arrays, and Bridge map JSON containing points, lines and areas. Configure rotation, scale, background, grid, points and fixed-point colors. Scale must be positive; the default displayed radius is 64 blocks.

Energy columns use 1×4 vertical or 4×1 horizontal panel pixels, with 2×10 vertical and 10×2 horizontal long variants. Their segmented battery display receives one number, defaults to 0–100 and clamps beyond the bounds. Two nodes divide low, middle and high ranges; default colors are **red, yellow and green**, respectively. Blank nodes split the range into thirds. Bounds and nodes accept channel output syntax, and each range has its own color. The latest number remains after activation ends.

#### Reference by name

Module names act as channel names throughout the same panel network, including all modules on merged panels and panels connected by cable. Use distinct names. AFN modules provide values; native modules provide only redstone strength through `strength`. Modules with multiple outputs use the highest output strength:

```text
${SliderName}
${strength($.SwitchName)}
```

Bounds must resolve to finite numbers, with the lower bound no greater than the upper bound; conditions must resolve to a Boolean. Invalid expressions stop output. The in-game chapter appears only while Dashpanels is loaded.

### Portable Map Channel Terminal

Left-click to broadcast a position or entity, middle-click to stop and right-click to open the last tab. Use `Alt` with the wheel or a number key to select the main channel. Save favorites and show nearby or hostile entities. The terminal excludes itself. It also works on lecterns, navigation tables and Create placards.

### Hidden Channel Terminal

Hold the configurator and right-click a face to create / edit a receiver. Sneak-right-click removes it, subject to board permissions. Middle-click copies configuration; sneak-middle-click exits copy mode. AFN devices cannot host hidden faces.

Hidden faces **weakly activate their host without powering adjacent blocks**. Covering a face does not block wireless reception. Configuration travels with pistons, Create contraptions and Sable structures; permanent destruction removes it. Automatic output handles displays, machine settings and installed Dynamic Filters.

### Channel Pager

Pagers work in inventory, on lecterns and on Placards. Frequency, name, avatar, ringtone, maximum loops and phrases are per-channel settings. Unread channels get a red dot; incoming messages blink the lamp and ring until acknowledged. Own messages align right and do not light the unread item screen. Right-click your own avatar in chat or channel settings to choose a player head or find item icons by name, ID or tag.

Left-click while holding a Pager to enter quick input; Enter or a second left-click sends a mapped phrase. Mappings are unique within one channel but may be shared across channels. Numeric-only mappings leave movement keys available.

Pagers and Bridge Dialogue share the format below and also accept plain text:

```json
{"avatar":"item:minecraft:apple","name":"Warehouse","message":"Delivery arrived"}
```

```json
{"name":"Warehouse","messages":["Arrived: ",{"minecraft:apple":8},"Thank you"]}
```

`messages` can mix text and several stock objects. Item / count fragments render as message stickers. Player avatars use `player:UUID`; other payloads become anonymous text. Empty Bridge sending avatar / name fields mean anonymous identity.

### Schematic frequency editor

Choose **Select blueprint** at the top left to browse `schematics/` and `Sable-Schematics/`. Search by folder or file name. Double-click a file or press Enter to open it. The editor saves a copy in the same folder by default. Enter a name at the bottom or enable **Replace** to overwrite the original.

The Blueprint Frequency Editor reads serialized frequencies in Create / Sable blueprints, including hidden faces, nested item contents and native frequency groups. Search and collapse groups, replace items or Space-edit boards. An empty slot in an existing group accepts any frequency item; wholly empty groups are omitted. Authorization binds boards and assigns shared access from a player list. Edit changes dot-separated prefixes / suffixes and globally replaces frequency / alias text.

Verified blueprints bind to the actual printer when identified by the server and preserve ACL; unverified copies clear old identities. Other players may build them. Inventories and tickets are not cloned; long-signal quotas are checked again.

## Tickets and trade

### Casting and printing

1. Craft a blank die with two brass sheets, one zinc block, a transmitter, redstone dust and four iron nuggets.
2. Set the issuing frequencies at the mold workbench, choose a type and edit both faces. You can copy one side to the other. Cast a blank die or recast an existing one.
3. Right-click an idle mechanical press with the die. Feed blank tickets onto a depot or belt two blocks below. Provide power and activate the issuing frequency to print. Sneak-right-click the idle press with an empty hand to remove the die.
4. Validators, auth card readers and identity pillars control access. Frequency boards are reusable. The device mode determines whether tickets are kept.

### Wallets and card holders

Installing the first frequency board claims the workbench. Remove both boards to release it. Tickets come in verification, currency, futures and free-form types. A Card Holder can turn a verification ticket into a reusable credential. The Ticket Wallet combines currency cards with the same issuer and frequency pair and returns the spare holder. It has 20 pockets. Shift-click to store items, or withdraw one, a stack or a specified quantity.

### Rail trade

Table cloths sell items. Trade counters buy them. A trade schedule sets items, price limits and stock targets. The train schedule controls destinations and departures. [Station example](https://zhengkanqin.github.io/AFN-WIKI/index.en.html#trade) · [Schedule actions and conditions](https://zhengkanqin.github.io/AFN-WIKI/index.en.html#train-schedules)

## Computers and Synaxis

CC:Tweaked accesses `afn_bridge` or the bundled module using actual channel names from the Bridge GUI:

```lua
local afn = require("afn")
for _, channel in ipairs(afn.channels()) do
  print(channel.name, channel.primary_frequency)
end
assert(afn.set_value("Notice", "Train approaching").success)
assert(afn.pulse("Notice", 15, 20).success)
```

Encode maps and mixed arrays with `textutils.serializeJSON(data, {unicode_strings=true})`, then decode the result with `textutils.unserializeJSON(v.value)`. [Map marker example](./FUNCTIONS.en.md#cc-json)

Connected computers can read and write channel values, activate channels, subscribe to events and configure displays. Lua cannot change, replace or remove auth boards.

Synaxis supplies activation input, value input and value output with the applicable Real, Boolean, Vec3 and Quaternion formats; cable ends must agree. Redstone bindings use screen-relative front / back / left / right / up / down, with exact or all strengths.

## AFN for servers

Modpack developers and server administrators can use AFN to manage official currencies, broadcast wireless signals and activate channels from the server to build a more engaging world.

[Server guide](https://github.com/zhengkanqin/AFN-WIKI/blob/main/API/server/README.en.md) · [Sample definitions](https://github.com/zhengkanqin/AFN-WIKI/blob/main/API/server/create_afn-issuance.json) · [Shop and signal examples](https://github.com/zhengkanqin/AFN-WIKI/blob/main/API/server/examples/ShopHooks.java) · [APIs and Javadoc](https://github.com/zhengkanqin/AFN-WIKI/tree/main/API)

[Bilibili](https://space.bilibili.com/396190439) · [Technical reference](./AGENT.en.md)
