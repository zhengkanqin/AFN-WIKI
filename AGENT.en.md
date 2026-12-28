# AFN technical reference

**AFN 2.2.0 · Create: Advanced Frequency Network**

> Examples may have been tested on a demo build or an older version of AFN. Features and commands may differ in your version.

[User guide](./index.en.html) · [Lua functions](./FUNCTIONS.en.md) · [Server API](https://github.com/zhengkanqin/AFN-WIKI/blob/main/API/server/README.en.md) · [Channel API](https://github.com/zhengkanqin/AFN-WIKI/tree/main/API) · [中文](./AGENT.md)

Keep commands, function names and fixed JSON keys verbatim. Server settings override the defaults below.

## 1. Environment and capability boundaries

Install on both client and server. Base environment: Minecraft **1.21.1**, NeoForge **21.1.218+**, Java **21**, Create **6.0.0+**. AFN unifies frequency matching, permissions, activation strength 0–15 and typed information in channels: control wireless redstone, read instruments, configure machines, display maps/messages and connect computers.

| Integration | Capabilities / declared requirements |
| --- | --- |
| CC:Tweaked | `1.118 ≤ version < 2`; bridge peripherals, built-in `afn` Lua module, events and permissions |
| Dashpanels | **2.1+**; AFN controls, displays, radar modules and Panel Link frequencies |
| Synaxis | Cimulink activation/value ports; AFN imposes no minimum or maximum runtime version |
| CreateImprove | **1.4.0+** enables text-frequency links and Signal Router integration |
| Create: Flight Control | **0.8.3+** enables parameter writing and navigation reading; disabled on older versions |
| Create: Aeronautics | Readings and configuration for navigation tables, sensors, propeller bearings, Hot Air Burners and Steam Vents; Wheel Mount suspension-strength configuration |
| Sable | Moving-structure coordinates, terminals following structures and structure keepalive for long signals |
| Sable Photomancy / Schematic API | Schematic capture, editing and printing when `sable_schematic_api` is provided |
| Create: Connected | Machine parameters/readings for clutches, kinetic batteries and kinetic bridges |
| Create Crafts & Additions | Electric Motor speed/direction; exact Accumulator FE values, percentage and progress-bar reading |
| Create Diesel Generators | Engine/Burner/Turret state and fluid readings; engine direction, turret aiming/spraying, valve opening and crank size |
| Create: Electro Energetics | Motor, component and transformer configuration; raw electrical measurements, not FE |
| Create Propulsion: Simulated | Read thrusters, transmissions, tilt adapters, Stirling Engines, and Coral Generators. Control throttle, vector deflection, and transmission mode when supported |
| Create: Radar | **5.0.0+**; radar contacts, targets, fire-control and warning readings; angles, targets, installed filters, safe zones, jammers and transponders |
| Create Big Cannons | Cannon readings, angles, aiming and firing |
| NetMusic | Record-player state/song/lyrics reading; speaker reading and control |
| Xaero's World Map | Client terrain source; not required on the server; maps/grids remain available without it |
| FTB Chunks | Optional client terrain source and channel overlays for both map views |
| SFN / Touhou Little Maid: Butler | External addon using the channel/logistics API; currently requires AFN **1.2.1+** and Touhou Little Maid **1.5.2+** |

All integrations except Create are optional; an unspecified requirement does not mean every version has been verified. Mod recommendations can be closed or disabled for the current version or all future versions. In-game help shows chapters for loaded mods and supports search, collapsing, favorites and code copying.

## 2. Frequencies: addresses, selectors and two slots

- **Receivers use concrete addresses; senders use addresses or selectors.** Addresses have `.`-separated layers, such as `factory.line_1.motor`. Ordinary and Authenticated Frequency Boards both store a primary frequency, up to **5** individually enabled aliases, and an OR/AND match mode. Hover over a real board in a container and press **Space** to edit it.
- `?` matches one character in the current layer; `*` matches any characters in that layer; `[A-C]` matches a character from the set in that layer; `**` occupying an entire layer matches zero or more layers; `factory.*.!private!test` excludes two names from that layer. These are not unbounded regular expressions.
- Receiver OR: the primary frequency or any enabled alias matches. AND: the sender's selector covers every enabled path. The receiver matches a complete path. Use `depot.**` on the sender to reach `depot` and its descendants.
- Frequencies usually have two slots. If either slot contains an AFN board, use **unordered two-slot pairing**, with both slots still required to match. Using only ordinary Create items preserves native slot order. The secondary slot may contain an ordinary item; two boards are not required.
- Minimal circuit: matching two-slot frequencies at both ends → power the sender with redstone → receiver responds. Use channel devices such as mailboxes/bridges to carry content. Frequency Boards are not consumed.

## 3. Authorization and long signals

Ordinary boards have no owner check. Auth boards store an owner, read and write permissions, a hidden primary frequency and an installation lock. The server checks reading, editing and installation separately. Frequency text cannot replace the actual board and its components.

Long signals are disabled by default: **same dimension, enabled independently at both ends, with valid bound Authenticated Boards**; frequency and identity must still match. They work across distances and wake unloaded devices on demand. Quotas count “**device × Owner**”, defaulting to **15** devices per Owner. Multiple channels/slots on one device with the same Owner count as 1; different Owners are counted separately. Bridges qualify through Authenticated Boards in their channels' real slots. Quotas and structure keepalive depend on server settings/budgets; do not promise unconditional loading for Sable structures of unlimited size. If a structure cannot be safely identified, guessed chunks are not used as a substitute.

While a train is stopped at a station, hold a positive long signal on the current schedule step or a registered onboard receiver to keep the carriages and transfer interfaces loaded. Switch it off once transfer finishes. [Loading and unloading a stopped train](./index.en.html#train-long-signal)

In `create_afn-server.toml` under `[infinite_range]`, `max_train_chunks` defaults to 16 chunks per train. Set it to 0 to disable train loading. `max_train_chunks_per_owner` defaults to 32 per train owner, `max_train_chunks_total` to 128 across the server and `max_train_chunks_per_tick` to 2 new chunks per tick. When a train exceeds a limit, only its receivers keep their normal loading.

```text
/afn longsignal find
/afn longsignal set <player> <quota>
/afn longsignal del <player>
/afn longsignal allset <quota>
/afn longsignal allset <quota> confirm
/afn longsignal alldel
/afn longsignal alldel confirm
/afn information max
/afn information max 65536
```

Channel text defaults to 1024 Unicode characters. Operators (permission level 2) query `/afn information max` or set any positive integer with `/afn information max <characters>`. Changes sync immediately and persist in the world serverconfig/create_afn-server.toml as `[information] max_characters = 1024`. The byte budget grows with the allowance; long text uses chunked storage and native NeoForge large-packet transport. Devices and the public API share the authoring allowance; reducing it does not delete existing content. Frequency names, expression sources, array/geometry counts and parsing complexity retain separate limits. Memory is not preallocated from the allowance. Newly drawn terminal coordinates are integers; plain vertices use `[x,y,z]`, with empty groups and redundant colors omitted.

`find` lists the locations/names of your own counted devices. `set` and `del` require permission level 3; `allset` and `alldel` require level 4 and must be repeated with `confirm` within **600 server ticks** (about 30 seconds at 20 TPS). `del` clears that player's long-signal configuration; `alldel` clears it server-wide. Changing a quota and deleting configuration are separate actions.

### Message budgets

Channel message scheduling: `[information_flow]` in the world's `serverconfig/create_afn-server.toml`. Server-wide publication budgets default to `short_bytes_per_tick=8388608` and `large_bytes_per_tick=8388608`; `short_message_bytes=16384` separates the lanes and `slice_bytes=262144` controls fair large-message progress. Payload-free signals bypass these budgets; unchanged content is not recharged. A progressing publication completes atomically before the latest pending state; pulse edges retain their order and duration, and pagers keep their event queue. `wire_bytes_per_tick=8388608` budgets aggregate paced server output; `wire_bytes_per_connection_tick=1048576` applies per connection in either direction. AFN data packets reaching short_message_bytes use fragments no larger than 64KiB and return to their original handlers only when complete, retaining session, permission and target validation. Small packets send immediately; small updates for an in-flight topic follow its older large update, preventing late state from undoing a clear. Settings are positive and may be raised; budgets do not preallocate memory. Congestion delay grows with content and fan-out. Initial full encoding, final parsing and rendering still have individual-message costs; arbitrary giant content cannot be guaranteed hitch-free.

## 4. Values and signal strength

A channel contains a stable identity, name, two-slot frequency, optional value, activation sources and strength **0–15**. **Changing a value does not activate it; receiving a signal without a value does not clear stored content.** Native values may be text, booleans or finite real-number arrays; objects/arrays can also be interpreted through JSON text. Multiple sources use the highest strength; sources carrying values are arbitrated deterministically by strength and persistent identity. Do not depend on arrival order when equal-strength messages compete.

Depending on their functions, devices support receive/send/bidirectional modes and sources such as redstone, wireless, manual screen interaction, computers, timers, immediate activation after changes and conditional activation. Incoming wireless mailbox data does not trigger change pulses/conditional retransmission; bidirectional mode does not directly echo incoming content onto the same frequency.

- Conditions use comparisons and logic, e.g. `${$.temperature} ≥ 30 & ${$.ready} = true`; bridges can use `${temperature} ≥ 30 & ${switch} = true`. Supports `=`/`==`, `!=`, `< > <= >= ≤ ≥`, `&`/`&&`, `||` and parentheses; ordered comparisons require numbers, and only boolean results are valid. Leave blank to disable.
- Output strength accepts a number or output syntax producing a number; decimals are floored and clamped to 0–15. Blank follows the source strength; local automatic activation without an external source is usually 15. Zero, a missing value or an error sends nothing. Convert numeric text with `number(...)` first.
- Mailbox conditions cannot read their own `strength($)`, but output strength can convert the raw input strength. Bridge conditions/strength must not create feedback through their own output strength; independent input channels may be read. Hidden terminals' current strength field also rejects their own `strength($)`, while content output syntax may read it.

## 5. Output syntax: paths, types and 33 functions

Output syntax transforms the **effective output** without changing the raw value. A single `${...}` preserves the result's type; surrounding text or multiple expression blocks produce text. Plain text passes through unchanged; blank means unconfigured. This is not Lua/JavaScript: no infix arithmetic, dynamic paths or arbitrary scripts.

| Context | Reference rules |
| --- | --- |
| Mailboxes, Stock Mailboxes, hidden terminals | `$` is the device's own input; plain text works with `number($)` and `text($)`. `$[0]` still reads the entire text; use `$.field`, `$.items[0]` for JSON |
| Bridges / DP panel modules | `${channel_name}`, `${channel_name[0]}`; use `$.channel_name` inside functions. Bridges do not support bare `$`; a name is not a wireless frequency |
| Special keys/spaces | `$["minecraft:apple"]`, `$["door state"]`; indices start at 0 and must be static |
| Own / other channels | Referencing your own name reads the raw value; other channels supply their effective output; cross-channel cycles are invalid |
| Arrays / scalars | Scalar functions, comparisons and conditions unwrap one level of a one-item array without `[0]`. Larger arrays require selection or aggregation. Structural and collection functions retain arrays |

Output expressions and `if` conditions support `=`/`==`, `!=`, `<`, `>`, `<=`/`≤`, `>=`/`≥`, `!`, `&`/`&&`, `||` and parentheses. Precedence: parentheses → `!` → comparison → AND → OR; logical operators short-circuit. Example: `${if(number($.Stock)>90 && $.Enabled,100,number($.Stock))}`. Comparisons do not coerce text; `number()` extracts `93` from `93%`. Computing an output value does not itself activate the channel.

Expression editors show one gray completion at the caret; press `Tab` to accept it. `Enter` starts an indented line; `Ctrl+Shift+F` formats expressions. Previews sit directly below the input, with only a short error category and position. Outside quoted text, expressions also accept full-width `（ ） ，`; strings and literal template text remain unchanged.

| Category | Signatures and key meaning |
| --- | --- |
| Missing values/structure | `default(x,fallback)` handles only missing/null; `exists(x)`; `type(x)`; `size(x)` returns text/array/object length |
| Conversion | `number(x)` extracts the first number, ignoring internal thousands commas; `unit_number(x)` also converts k/m/g/t into thousand/million/billion/trillion; `text(x)` converts a scalar to text; `boolean(x)` accepts only booleans or lowercase true/false; `json(x)` encodes an existing value and must be outermost; `game_time(x)` converts time text into game ticks |
| Aggregation | `sum(x)`, `avg(x)`, `min(x)`, `max(x)` require a nonempty numeric array; `join(x,separator)` joins scalar arrays |
| Math | `add(a,b,...)` requires at least two numbers; `sub(a,b)`, `mul(a,b)`, `div(a,b)` (nonzero divisor); `round(x,digits)`; `clamp(x,min,max)` |
| Text | `substr(x,start[,length])`; `contains(x,part)`, `starts_with(x,part)`, `ends_with(x,part)`; `replace(x,from,to)` replaces all literal occurrences; `split(x,separator)` preserves empty entries; `trim(x)`, `lower(x)`, `upper(x)` |
| Branching | `if(test,yes,no)` requires a boolean condition; false/missing selects no. `switch(x,match,result,...[,fallback])` compares both type and value; both functions evaluate only the selected result |
| Strength to information | `strength($)` or `strength($.channel_name)` reads activation strength 0–15, or 0 when inactive; the argument must be a complete channel root |

Function names are case-insensitive. Ordinary functions take a static path or nested function as their first argument, with configuration arguments as JSON literals. Arithmetic requires at least one argument from a path/function; it is not a constant-only calculator. `if` does not infer booleans from numbers; numeric `1` differs from text `"1"` in `switch`. `json` encodes values rather than parsing strings. `default` does not hide format/type/division-by-zero/budget errors.

```text
Raw text 1,234,211 su   → ${number($)}                             → 1234211
Numeric channels a=2,b=3,c=5 → ${add($.a,$.b,$.c)}                 → 10
JSON {"enabled":true} → ${if($.enabled,"Running","Stopped")}      → Running
JSON {"mode":1}       → ${switch($.mode,0,"Stop",1,"Go","Unknown")} → Go
Input strength 7      → ${add(strength($),2)}                      → 9
JSON {"items":[2,3]}  → Stock: ${sum($.items)}                     → Stock: 5
```

Default budgets: input/output each **1024 code points and 4096 UTF-8 bytes**; function arguments/nesting depth/path depth each **8**; **16** references; **128** array items; **64** object members; `round` **0–3** decimal places; **34** significant digits. Servers may adjust these. Configured expressions are compiled/cached and updated when dependencies change; unconfigured expressions are not evaluated.

## 6. Mailboxes, logistics, stock and dynamic filters

| Device | Usage and output |
| --- | --- |
| Mailbox | Right-click to configure; receive/send/bidirectional; content, output syntax, preview, timer, activation after changes, conditions and output strength; redstone sends, wireless receives; automatic reading and automatic output are mutually exclusive |
| Directional / Modulating Mailbox | Receive by angle or by distance. Both support manual and automatic output on stationary and moving structures. |
| Logistics Receiving Mailbox | Bind a Create logistics network and place orders using the received material list and address; does not read stock |
| Stock Mailbox | Attributes require a directly attached container. Logistics networks accept item lists only. Click items to list them or choose Add rule for an attribute row. A stack counts once if it is listed or matches every term in any one row. |
| Dynamic Filter | Receives only while installed in a target filter slot, not while held. Writing rules replaces the entire configuration; invalid rules preserve the old configuration, empty rules allow nothing. Supports item IDs/unique names, tags, Create attributes, conjunction/disjunction and other modes. A stock Map with quantities becomes a quota filter: allowed quantities are consumed and reset on the next write |

```text
{Apple, Bread}                                      Item rules
tag:minecraft:logs                                  Tag rule
{Apple:2, minecraft:bread:1, #minecraft:logs:5}       Quota rules
```

**Books and clipboards**  Hold a Book and Quill, a written book or a Create clipboard in your main hand. Aim at a standard mailbox and middle-click to replace the channel value. The item stays intact. Existing activation rules apply. Left-click still pastes settings and right-click copies them.

- Book  Pages are joined with line breaks. Blank pages are preserved. `First stop\nSecond stop`
- Tasks  Entry order and check marks are preserved. `{"tasks":[{"text":"Load train","checked":false}]}`
- Address  An unchecked `#North` becomes `North`. Pick one address or all unique addresses. A mixed list also offers all tasks. `{"addresses":["North","South"]}`
- Schematicannon  Both book and clipboard checklists include missing materials only. Set the default address on the logistics mailbox before activating the sender. `{"items":[{"item":"minecraft:stone","count":70}]}`

Writing requires permission. Automatic reading, blank or oversized input, incomplete checklists, fully stocked builds and orders exceeding the request limits all leave the previous value intact.

Automatic reading samples only checked entries: **one selection passes through unchanged; multiple selections produce JSON**. Selecting all is supported. Keys prefer field names, adding the source only on collisions; whitespace/punctuation becomes underscores. Numbers/booleans/standard JSON retain their types; other data becomes strings. Exceeding the content budget returns `{"error":"content_limit"}` rather than truncated JSON.

### Query stock over a channel

#### Set up the Detect tab

Attribute queries, including those combined with an item list, require a directly attached container. Logistics networks accept item lists only. Auto checks a linked network first. Select Local to use attributes.

Scan opens on the attached inventory when available. The bag shows your inventory. Search the item list for anything missing from both.

The item list and attribute rows are independent. Count a stack once if its item is listed or it matches any attribute row.

Click an item below to add or remove it. Search by name or ID.

Right-click an item below or click a listed item to inspect its attributes. All terms in a row must match. Click a term to invert it or right-click to remove it. Keep at least one positive term per row. You can test whether an item was renamed, but cannot specify a name or item in an attribute row.

Click the clipboard at the bottom left to import a short query or JSON. Right-click to open the current query. Preview, copy or apply it in the editor.

Drag items into the Query frequency slots on the Send tab to set `stock.ask`. Use `stock.reply` on the block. Send a query to the first frequency and read the reply on the second. Avoid overlapping wildcards. Long signal extends incoming range only.

```text
iron_ingot,copper_ingot
```

```json
{"items":["minecraft:iron_ingot","minecraft:copper_ingot"]}
```

With the default settings, 65 iron ingots and 32 copper ingots give 65,32. Append |total for 97.

#### Short form

Separate item names, paths or IDs with commas. Start an attribute row with a semicolon. Join its terms with &&. Use ! to invert an attribute, ? to reuse the saved query and a single | for options.

```text
#saplings&&!@create|container|total
```

```json
{"conditions":[{"all":["#minecraft:saplings","!@create"]}],"source":"container","quantity":"total"}
```

This counts saplings from mods other than Create, including vanilla saplings. Use # for tags, @ for mod IDs and attr: for Create attributes. A comma or || can also separate alternatives.

Use one option per group. Omitted settings stay unchanged.
Source  auto / container / network
Format  array / json / map
Quantity  count / groups / total
Keys  names / ids
Save  save, optionally with interval=40

items is a single list of alternatives. Each all in conditions defines one attribute row. The result is their union. Supplying either field replaces the entire selection.

auto prefers a linked logistics network. network accepts only the item list. Choose container for attribute rows or a combination of items and attributes.

format selects array for ordered numbers, json for item rows or map for key-value pairs. In json and map, names uses display names when true and IDs when false.

quantity selects count for item counts, groups for stacks rounded up per item or total for one combined item count.

Arrays list explicit items in query order, including zeroes, then other matches by registry ID. Stacks are rounded up after counting each item type.

Use tags, mod IDs or Create attributes inside all. Parameterized attributes accept a single exported dynamic filter entry. Set inverted to true to invert it. Item names and IDs belong only in items.

#### Combine items and attributes

With 5 oak saplings, 3 spruce saplings and 7 oak logs, list oak logs and add a row for saplings. The total is 15.

```text
oak_log;#saplings&&!@create|container|total
```

```json
{"items":["minecraft:oak_log"],"conditions":[{"all":["#minecraft:saplings","!@create"]}],"source":"container","quantity":"total"}
```

List iron ingots and use three attribute rows for saplings, edible items from Create, and oak logs. A stack matching several criteria counts once.

```text
iron_ingot;#saplings;@create&&attr:consumable;#oak_logs|container|total
```

```json
{"items":["minecraft:iron_ingot"],"conditions":[{"all":["#minecraft:saplings"]},{"all":["@create","attr:consumable"]},{"all":["#minecraft:oak_logs"]}],"source":"container","quantity":"total"}
```

Return the combined number of iron and copper ingots in the logistics network.

```text
iron_ingot,copper_ingot|network|total
```

```json
{"items":["minecraft:iron_ingot","minecraft:copper_ingot"],"source":"network","quantity":"total"}
```

All attribute rows share a limit of 32 terms and 8192 bytes of compact storage. Exact items, custom names and creative tabs cannot be used in attribute rows. Put a tag or mod check before a recipe check.

Large requests run across multiple ticks. Under load, wait for a reply before sending the next request. Scans do not lock inventory. A container version change sends the scan back to the queue.

Set server-wide per-tick budgets under `[stock_mailbox]` in `create_afn-server.toml`. Defaults allow 16 new tasks, 2048 entry operations and 512 attribute units. Basic tests cost one unit. Recipes, capabilities and custom predicates cost four. The 1000 microsecond time target cannot interrupt a single mod call.

```toml
[stock_mailbox]
max_scans_per_tick = 16
scan_microseconds_per_tick = 1000
scan_entries_per_tick = 2048
attribute_units_per_tick = 512
```


#### Save settings

A request normally runs once. Add save or "save":true to store the settings and query now. With save, interval accepts 20–72000 whole ticks or 0 to turn off periodic reads. Send ?|save|interval=0 to turn off the timer and query once more.

```text
#saplings&&!@create|container|total|save|interval=40
```

```json
{"conditions":[{"all":["#minecraft:saplings","!@create"]}],"source":"container","quantity":"total","save":true,"interval":40}
```

```text
iron_ingot,brass_ingot|network|groups|map|names
```

```json
{"items":["minecraft:iron_ingot","create:brass_ingot"],"source":"network","quantity":"groups","format":"map","names":true}
```

- Powered text triggers one query. Changing the text while powered triggers another. Turn power off and on to repeat identical text. Power without text retains its usual behavior.
- Listed items out of stock report zero. For an attribute-only query with no matches, map returns {}, json an empty list, and array or total returns 0. Network stock can lag by about 20 ticks.
- Local output syntax and strength rules apply. By default the reply lasts two ticks at the triggering strength. Temporary reads leave change detection alone. Scans and rule evaluation share server budgets. Each device queues up to 16 waiting requests in order and rejects new ones while full.
- For protected devices, one sender identity must have write access to every protected trigger and output board to save. Frequencies, access rules, network binding, long signal and output rules cannot be changed remotely.
- Select up to 256 item types. Arrays allow 128 values. A list or map that exceeds the channel limit returns an overflow notice. The default message limit is 1024 characters.
- Stock queries reject wildcard selectors.
- Single-player names follow the game language. Dedicated servers use the server language, with vanilla and mod names supplied on Simplified Chinese hosts. To force Chinese, set `language = "zh_cn"` under `[readout]` in `create_afn-server.toml`. This explicit setting also affects field names for multi-reading mailbox output.

## 7. Automatic reading: what can be read

Attach the mailbox to a device or link a specific Factory Gauge. Enable Auto Read and select the readings.

For handheld input, disable Auto Read and hold a book or clipboard in your main hand. Aim at a standard mailbox. When the crosshair turns into a pencil, middle-click to replace the channel value. Existing activation rules apply.

| Target | Data |
| --- | --- |
| Vanilla, Book and Quill or written book (held) | Full text with line breaks between pages. Use a lectern for the current page. Schematicannon books list missing materials only. |
| Create, Clipboard (held) | Tasks retain check marks. Pick one or all unchecked #addresses. Material lists only include missing items. Right-click copies settings and left-click pastes them. Placed clipboards cannot be read automatically. |
| Lectern | Attach a standard mailbox to a lectern and enable automatic reading. Turning a page updates page_text and page. book_text joins pages with line breaks and keeps blank pages. page starts at 1. pages is the total number of pages. title and author are empty until the book is signed. Removing the book sets has_book to false, resets both page numbers to 0 and clears all text. Select one field for its value or several fields for a JSON object. `{"page_text":"A2","book_text":"A1\nA2","page":2,"pages":2,"title":"AFN","author":"Alex","has_book":true}` |
| Create Nixie Tube; Speedometer; Stressometer | Current text; RPM; progress bar, percentage, current/total/remaining stress |
| Packager | Last package address, items and local sequence. Successful unpacking or a packed item reaching the output increments the counter. Identical consecutive packages trigger separate change pulses. |
| Nameplate (all colors) | Plate text |
| Navigation Table | Current block-center coordinates in world space (including Sable motion), target, distance and ETA |
| Smart Observer; Threshold Switch | Matched item/fluid quantity or list, package address; container fill ratio |
| Belt/Depot/Weighted Ejector; Andesite/Brass Tunnel | Current item name; cumulative count/throughput |
| Cuckoo Clock; Train Station/Observer; Elevator Contact | Time; station/train state and name; current floor |
| Boiler Fluid Tank | Boiler state |
| [Factory Gauge](#factory-gauge) | Select a linked quadrant to read stock, requests and settings |
| Seat | Passenger name |
| Stock Ticker / Stock Link | AFN name of the associated logistics network; unnamed placeholder text does not automatically merge networks |
| Aeronautics altitude/speed/attitude/optical/laser sensors | Actual source modes such as altitude/air pressure, speed, attitude, detections/distance |
| Portable Engine, Docking Connector, Wireless Redstone Typewriter, Helical Gear/Drive Rod | Their respective operating states and input/transmission readings |
| Aeronautics Hot Air Burner / Steam Vent | Gas-related readings |
| Flight Control Navigation Terminal | Current target index (starting at 1), target world coordinates, segment completion 0–100%; coordinates are empty without a target, progress is empty without an explicit segment-progress value |
| CBC Cannon Mount / Fixed Cannon Mount | Ordinary: actual local yaw, pitch and assembly state; fixed: integer ±45-degree angle settings |
| Connected Kinetic Battery / Horizontal Boiler Tank | Battery/boiler readings |
| Crafts & Additions Accumulator | Exact integer FE for stored/capacity/remaining capacity, percentage or progress bar; any member block reads the whole structure |
| Diesel Generators engines / Powered Engine Shaft | Actual RPM, production state and current SU capacity; engines also expose direction 0=clockwise/1=counterclockwise and fuel mB/capacity/name/ID. Modular members read their controller; Huge Engine RPM/capacity come from the shared shaft |
| Electro Energetics | Meters: V/A/W/kWh/Hz, native phase/phase-order state. Accumulators: total/per-cell C, capacity C and SOC %. Components: configured R/C/L, turns/ratio/opening; motor/pump/brush RPM and voltage; switch requested state/arcing and fuse rating. Only selected fields are sampled; numeric outputs omit units. |
| Create Propulsion | Thrust in PN, throttle 0–1, and clear exhaust distance. Model-specific readings include liquid fuel mB, solid fuel and burn ticks, FE, and current or target vector. Read raw gear and mode, tilt angles, Stirling RPM and enabled state, or Coral Generator fluid and FE |
| Diesel Generators Chemical Turret / Burner / Pumpjack Hole | Current/target yaw/pitch, actual spraying and fluid readings; valve opening 0–1, heat, output 0–15 and fluid; original oil reserves in integer B |
| Radar Bearing / Plane Radar / Sky Radar / Sonar Bearing; Monitor / Network Controller | World point arrays, map JSON, detailed contacts and counts. Monitors use display caches; others preserve reported/jammed contacts. Target ID/position/velocity/category/friendly plus applicable operating/range/sweep/power/structure/network readings |
| Radar controllers; RWR / Directional Jammer / Identification Transponder | Angles, limits, alignment/firing; warning strength and threats; jammer orientation/discharge/emitter; structure name and identity-registration state (not identification codes) |
| Vanilla Note Block, Target, Respawn Anchor, Command Block, Enchanting Table; CC:T computer | Note/hit/charge/specified scoreboard entry/enchantment/computer content from the corresponding display sources |
| NetMusic Speaker | Broadcast address, name, range and playback state |
| NetMusic Record Player | Playback state, song title, artist, translated title, total/elapsed/remaining seconds, progress, current/all lyrics, song URL, loop, redstone, VIP, read-only and disc presence |

Radar only samples selected fields, sharing 5-tick snapshots. `points_array` returns `[[x,y,z],...]` directly usable by Bridge maps/DP Radar. Map JSON is `{"points":[{"position":[x,y,z]}],"total_count":N,"returned_count":M,"truncated":false}`; Detailed Contacts uses `tracks` (id/position/velocity and available metadata). Length limits remove whole contacts, never cut JSON; standalone returned_count/truncated describe Coordinate Array. Extract the map field when reading multiple items.

NetMusic progress is estimated from the server countdown, not exact audio time. Only checked entries are sampled/lyrics requested. Lyrics are cached asynchronously and available only for supported song sources. Missing lyrics are empty; oversized full lyrics return limit-exceeded text rather than incomplete truncated content.

### Factory Gauge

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

## 8. Automatic output: what can be controlled

A mailbox applies its output syntax and writes to the selected target. Hidden terminals can write to their host block. They cannot link to Factory Gauges. Display targets read text; configuration targets accept common bare values/shorthand or complete/partial JSON, preserving fields not supplied. Items accept registry IDs, shorthand paths and **unique** localized names. Range, ingredients, inventory, assembly and the target machine's own rules still apply.

| Target | Fields / actions |
| --- | --- |
| [Factory Gauge](#factory-gauge) | Link a quadrant to set stock target, item, address, ingredients, yield, promise expiry or pause state |
| Nixie Tube, Display Board; Sign, Lectern, Display Link | Text; Display Boards support multiline text, `[green]`/`[red]`/`[glow]`, and `{ [w=4,cycle=numeric] 03 \| [w=12,right]Copper Ingot }` for segment width/alignment/cycling; Chinese characters usually occupy two cells; normal operation is required |
| Stock Ticker/Stock Link; Frogport/Postbox | `network` renames the logistics network (matching names merge networks, changing connections); `address` changes the package address |
| Packager | `{Apple:4}` or `items/address/allow_partial`; insufficient stock rejects the entire order by default; partial fulfillment must be explicitly enabled |
| Brass Funnel/Belt Funnel; Brass Tunnel; Weighted Ejector | `amount/mode`; distribution `mode`; world `target_pos` or `stack_size` (write only one kind at a time) |
| Rotation Speed Controller/Creative Motor; Steam Engine/Windmill Bearing | `speed` (−256–256); `direction` / `rotation_direction` |
| Mechanical Bearing/Sticky Mechanical Piston; Clockwork Bearing; Cart Assembler | `movement_mode`; clock `mode`; minecart `movement_mode` |
| Mechanical Arm | `mode`, relative `take_positions/deposit_positions`; world `take_positions_absolute/deposit_positions_absolute`; up to 64 points per side. Submitting replaces that side, an empty list clears it, an omitted side is retained; during transport, waits until empty-handed to apply |
| Deployer | `mode=use/punch` (0/1), `filter` item ID, short path or unique localized name. Example `{"mode":"use","filter":"minecraft:apple"}`. Empty text or `minecraft:air` clears the filter |
| Mechanical Saw/Basin | `result` selects a **result item**, not a recipe ID; Chinese names are supported; `minecraft:air` clears the filter; recipe conditions cannot be bypassed |
| Mechanical Roller; Brass Repeater family; Valve Handle | `mode/material`; `delay`; `angle` |
| Sequenced Gearshift | Text or `steps`; turn/drive/delay/await/stop, directions forward/reverse/fast-forward/fast-reverse; at most 5 steps including an automatically added stop. Writing stops the old program; apply redstone separately to start |
| Aeronautics Nameplate | `name/text_color/glow` |
| Portable Engine, Universal Joint/Optical/Speed Sensor, Laser Pointer | `rotation_direction`, `axis`, `range`, `max_speed`, `max_range` |
| Steering Wheel/Torsion Spring; Rotation Bearing; Redstone Accumulator/Inductor | `max_angle`; `locking`; `delay` |
| Aeronautics Propeller/Gyro Propeller Bearing; Hot Air Burner; Steam Exhaust; Wheel Mount | `thrust_direction`; `hot_air_amount`; `steam_amount`; `suspension_strength` |
| CBC Cannon Mount | Decimal local `yaw` ±360 degrees (0 south/90 west/180 north/270 east), decimal `pitch` ±90 degrees within native cannon limits; integer world `target` overrides angles, `fire_count` 0–64. Shorthand `120.5,30,1`. Turning requires effective RPM per moving axis: bottom yaw/side pitch, capped at RPM×0.0375 degrees/tick; an active source holds the goal. Inactivity/unload/disassembly/replacement releases and cancels shots. No ballistics; both mounts share limits of 64 shots/mount, 256 pending mounts/server and 1200 ticks |
| CBC fixed Cannon Mount | `yaw/pitch/fire_count` or integer world `target:[x,y,z]`; target takes priority over angles, then fires after turning. Angle-only/target-only writes cancel pending shots; at most 64 queued shots retained for 1200 ticks; no ballistic compensation |
| Connected Gauge Board, Centrifugal/Flywheel/Overstress Clutch, Kinetic Battery/Bridge | Display content, `speed_threshold/direction/delay`, `direction/stress_multiplier` |
| Crafts & Additions Electric Motor | Signed integer `speed` RPM, 0 stops; `direction` forward/reverse or 0/1 overrides the sign and alone preserves speed magnitude. Bare `-64` or `{"speed":64,"direction":"reverse"}`; range follows motor configuration |
| Diesel Generators engines / Powered Engine Shaft | `direction=clockwise/counter_clockwise` (0/1); bare `1` or `{"direction":"counter_clockwise"}`. Whole modular groups / engines on one shaft change together; an empty shaft cannot be configured |
| Diesel Generators Chemical Turret | `yaw/pitch/spray/spray_once`; bare `90,-20` or `{"yaw":90,"pitch":-20,"spray":true,"spray_once":false}`. Yaw normalizes 0–360, pitch −50–11. Sustained spraying needs `spray=false` to stop, not a falling channel signal; single spray does not wait for aiming. Fluid/power remain required |
| Electro Energetics configuration | Bare values or partial JSON. `speed` integer -256–256 RPM; `resistance` 0–1000000 ohms; `capacitance` 0–1 F including HV capacitors; `inductance` 0–1 H; `voltage` 0–1000000 V, converter 0–4320 V in 10-V steps; `ratio` 0.02–50 or variac 0.1–2, nearest native preset; `turns` integer 1–100; HV switch `connected` boolean, using native motion/arcing with no reset on signal loss. Potentiometer/variac input sets the configured maximum, not the live wiper position. |
| Create Propulsion control | Bare throttle or `{"throttle":0.6}` (0–1, binary on solid fuel); redstone resumes on signal release and CC has priority. Vector thrusters also accept `[0.4,-0.2]` or `{"x":0.4,"y":-0.2,"throttle":0.6}`. Axes are −1 to 1 and remain set until updated, including by native wireless input. Redstone Transmission mode is `direct/incremental` (0/1) |
| Diesel Generators Burner / Pumpjack Crank | `burn_rate` valve opening 0–1, bare `0.5`; crank `size=normal/large` (0/1). Original mechanical, redstone and assembly conditions remain active |
| Radar Auto Yaw / Auto Pitch / T-Pitch | `angle/min_angle/max_angle/action`; yaw angle±360°, limits±180° relative to neutral; all pitch angles±90°, subject to native limits. Pitch also accepts world `target:[x,y,z]` or `target_id`, defaulting to `aim_only`; `mode=manual_target` fires under original conditions, `auto/release` restores radar control; coordinate modes require an active signal and release on inactivity/source or target unload |
| Radar Network Controller / Monitor | `target_id/clear_target`; `detect_*`, `ignore_names/identification_code`, `target_*/auto_target/line_of_sight/prefer_high_arc` require corresponding installed filters. `safe_zones` from/to are world coordinates, or storage-local when a structure UUID is supplied; empty arrays clear zones |
| Sky Radar; Directional Jammer; Identification Transponder | `yaw/resume_rotation`; `yaw/pitch/enabled` (power/redstone/charge/target still required); `name/code` (20/10 characters, loaded Sable structure; name affects only that structure, code propagates through the loaded connected chain while retaining names) |
| Radar Fire Controller | `powered` or bare true/false; true is maintained while the source channel is active and released on inactivity/target unload. false does not permanently inhibit automatic fire control; prefer independent control or Pitch manual_target |
| Vanilla Note Block; NetMusic Speaker | `instrument/note`; `state/source/name/range` (stopping a live stream disconnects it; play reconnects) |

```text
{"deposit_positions_absolute":[[${$[0]},${$[1]},${$[2]}]]}
{"target":[${round($[0],0)},${round($[1],0)},${round($[2],0)}],"fire_count":1}
```

**Flight Control writing** (0.8.3+): all devices below accept minimal number sequences for common parameters, complete JSON or partial JSON. Common PD shorthand is `2,0.5` / `2 0.5`, with no `pd` prefix required. See the WIKI device catalog for complete keys/ranges.

| Device | Configuration set / minimal meaning |
| --- | --- |
| Attitude Stabilizer | `p,d,mode,forward,enabled`; minimal P/D |
| Altitude Stabilizer | `p,d,mode,altitude,delay,step,enabled`; minimal P/D |
| Distance Coupler | `p,d,min,max,invert,mode,enabled`; minimal P/D |
| Linear/Angular Velocity Coupler | `px,dx,py,dy,pz,dz`, positive/negative limits `xp,xn,yp,yn,zp,zn`, `enabled`; minimal per-axis P/D |
| Flight Control Terminal | Enabled/facing/sensitivity/aiming angle; three-axis P/D, angular acceleration/velocity, bank/bank-down angle, crosshair/camera offsets, redstone three-axis P/D/speed and synchronization; minimal input sets only redstone three-axis P/D |
| Attitude Projector | `height,scale,ground_height,show_ground,show_axes`; minimal `scale` |
| HUD Projector | `height,depth,scale,forward`; minimal `scale` |

## 9. Bridges: multichannel screens

Tile bridges facing the same direction into a solid rectangle. Sneak-right-click to configure or right-click to interact. Each channel has its own name, slots, value, direction, strength, conditions, timer, range and output syntax. Regions may exceed 4 × 4 but cannot overlap.

| Mode | Capabilities |
| --- | --- |
| Default/Text; Switch | Text/clickable options; single-value/component switches supporting true/false and 0/1 |
| Bar chart; Gauge | Numeric components, bounds/names, adaptive centering, horizontal/vertical layout |
| Map | Terrain/grid, points/lines/areas with names/colors, favorites, entity/hostile markers, self/target and distance/coordinates, rotation/following Sable attitude |
| Logistics; Stock | Orders with multiple item/quantity/address groups; stock JSON/Map with item icons and quantities |
| Conversation | Pager JSON/anonymous text; latest-only or scrolling history; avatars/names, simple replies, sender identity and clear button |

Names, standby state, interaction, confirmation, background/control/other foreground colors are independently configurable. Disabling interaction also disables list scrolling. “Display output syntax” only displays effective results and disables screen interaction. `.bridge` files include settings, data and screen regions. Import skips invalid or overlapping regions.

On maps, wheel zooms, middle-drag pans and recenter fits the view. Draft views are not taken over before confirmation; after submission/external target/self movement, refitting occurs only when points leave the view. Entity settings control whether corresponding screen buttons appear; clicks near targets snap to them. Lines/areas disable the original self-to-target line; bottom-right information uses the first point and self.

### Channel Data Module

[Queue simulator and node examples](./index.en.html#channel-data)  |  [Dispatch flow](./assets/flows/dispatch.afnc.json)

Attach the module to a bridge on any face except the display. A module owns its data. Compute modules on the same bridge can read and write it. Bridge expressions can only read it. Data entries do not occupy channel slots, have no strength and cannot hold a long signal. Use a real channel to communicate with other bridges, network modules, CC:T or Cimulink.

| Type | Example | Data nodes |
|---|---|---|
| Variable | `${Stop}` | Set variable, Copy value, Increment, Compare and set |
| Stack | `${Queue}` | Push, Pop |
| List | `${Stops[1]}` | Append, Insert, Replace item, Remove item |
| Set | `${Allowed}` | Add member, Contains, Remove member |
| Dictionary | `${Fares.Harbor}` | Put key, Get key, Delete key |
| Table | `${Schedule[0].Stop}` | Append row, Find row, Update row, Delete row |
| History | `${Arrivals[0].value}` | Sample, Record, Read recent, Recent mean |

- Stack index 0 is the next delivery. `${Queue}` reads all records. `${size($.Queue)}` counts them. Reading never consumes a record. Pop removes the first item only if its local destination accepts it. Empty stacks, self-transfers and rejected writes take the failure exit.
- Fixed variables accept writes. Live formulas follow their dependencies. Snapshot captures the evaluated value. A number is available as `${Price[0]}`. Use `${mul($.Count[0], $.Price[0])}` to compute a total. Formula cycles are rejected, including cycles through a channel.
- Write pushes onto a stack, appends to a list, adds a unique set member or records a history sample. Dictionary input requires `{"key":"Harbor","value":8}`. Append a complete object to a table. Update row can change a subset of fields. History entries have `tick` and `value`, newest first.
- One module holds 16 entries, 128 total container records and 64 KiB of names, values and formula sources. One dictionary has up to 64 keys. A table has 1–8 columns. Use a path selector if the full container exceeds the server output budget.
- Data and channels share a case-insensitive namespace. Resolve conflicting names before joining bridges. After a split, data follows its attachment. Existing references do not bind to a different object with the old name. The dropped module retains live contents. Schematic copies use configured defaults and new identities.

## 10. Shared map data structure

Coordinates are world `x,y,z`. Supports a single point `0,64,0`, flat groups of three `0,64,0,32,64,16`, `[[0,64,0],[32,64,16]]`, `{"name":"Warehouse","position":[0,64,0]}`, or `x/y/z` fields. Complete mixed example:

```json
{"points":[{"name":"Warehouse","position":[0,64,0],"color":"#FF7043"}],"lines":[{"name":"Route","points":[[0,64,0],[32,64,16]],"color":"#66BB6A"}],"areas":[{"name":"Work Area","points":[[0,64,0],[32,64,0],[32,64,16]],"color":"#42A5F5","text_color":"#B3E5FC"}]}
```

Lines require at least 2 vertices and areas at least 3, connected in order. `areas` may be written as `polygons`; multiple shapes may be mixed. `name` is displayed; `color` colors the shape and `text_color` the text. Omitted colors use device colors; explicit vertex colors override parent-shape colors. Accepts `#RRGGBB/#RGB/0xRRGGBB`, RGB integers and `[r,g,b]`. Bridge map clicks still **replace the value with a single coordinate**, rather than appending; nearby displayed points/vertices can snap. DP radar accepts the same structure. Portable-terminal item screens draw points/lines/areas, with colors/names according to their screen rules.

## 11. Portable Map Channel Terminal and hidden terminals

**Portable terminal**: multiple channels (up to 16), each with its own name/frequency/value/mode/strength/long signals/output syntax. Right-click opens the unified configuration/map GUI and remembers the last tab. While held, Alt+wheel/number keys switch the primary channel; taking it out/switching shows the current channel. Left-click captures and broadcasts a target. Middle-click stops the current broadcast. Switching the primary channel does not stop other broadcasting channels. Broadcasts continue in the player's inventory; removing it from the inventory stops them unless it has a valid base. Passive reception requires holding or valid placement; Navigation Tables receive only the primary channel. Supports lecterns and Create Placards; creative placement also removes the original held item to prevent duplicate identities.

Map GUI: create points/lines/areas with the bottom-right symbol buttons. Drawing snaps to existing vertices in visible channels and the current draft; newly drawn nodes use integer coordinates, and double-click ends a line/area. **Creation only changes the value and does not automatically broadcast**; inactive values still draw with gray nodes. Right-click to broadcast content/all content, stop, favorite or clear. Selecting a shape changes these actions to rename/recolor/broadcast individually/remove. “Broadcast individually” clears the current channel's other shapes. The left arrow expands the channel list; top tabs appear only on hover. Bottom-left rotation/entity/hostile buttons; the entity list excludes self. Favorite points are independent of inactive shapes.

### Xaero and FTB Chunks

Xaero / FTB Chunks reception: the AFN button on either world map opens two frequency references (at least one AFN board), inventory, enabled/minimap/long-signal toggles. Both maps share channel settings and last received content, which persist per player after broadcasts stop and across relogs. World map and minimap visibility are independent and enabled on new channels. Hover over the AFN icon to toggle them. A valid frequency keeps receiving while hidden; changing frequency or deleting a channel clears its old content. No handheld device is needed; receives bridge point/line/area formats and names/colours. Minimap is optional and separately enabled. Long signal uses one stable player-device identity and the normal Owner quota, shared by both maps. Receiver snapshots only change on new values/power changes; no extra terrain rendering or chunk scans.

Up to 16 channels share one device registration. Use the same AFN version on both sides.

**Hidden terminal**: right-click a non-AFN block face with the configurator to create/edit; sneak-right-click removes it. Authorization restrictions still apply. Middle-click copies configuration, sneak-middle-click exits; new faces inherit the frequency. Holding the configurator reveals configured/preview faces. Receivers **weakly activate their host without powering its neighbors**; covered faces still receive wirelessly. Output syntax/strength/automatic output can remotely write to the host using the same commands as attached-block output. Hidden terminals cannot link to Factory Gauges. Configuration survives pistons, Create contraptions and Sable physicalization/dephysicalization; only permanent destruction deletes it. No cable-control mod is required.

## 12. Pagers and message formats

Pagers provide multichannel chat: each channel has its own frequency/name, long signals, sender avatar/name toggles, ringtone style/disc/pitch/volume/maximum loops, quick phrases/key mappings. Repeated messages can be received again. Unread channels show red dots; incoming messages flash/ring, and the small screen shows the latest avatar, going black after viewing. Your own manually sent messages align right and do not light your unread screen. Right-click your own avatar in chat or channel settings to choose your player avatar or search item icons by name/ID/tag. Left-click while holding to light the screen and enter a mapping; Enter or another left-click sends. Mappings are unique within a channel and reusable across channels; all-digit mappings do not occupy movement keys. Lecterns/Placards allow opening and audible ringtones.

```json
{"avatar":"item:minecraft:apple","name":"Warehouse","message":"Supplies have arrived"}
```

```json
{"avatar":"player:UUID","name":"Warehouse","messages":["Delivery: ",{"minecraft:apple":8},{"minecraft:bread":2},"Please collect"]}
```

`messages` can mix text and multiple stock JSON/Map objects, displayed as item-icon/quantity emotes. Unformatted text is received anonymously; disabling both identity fields sends plain text. Bridge Conversation/DP Radio use the same parser. Empty custom bridge avatar/name fields mean anonymous; player identity is not guessed.

Geometry messages: send bare map-terminal `{"points":[{"position":[0,64,0],"name":"Warehouse"}],"lines":[],"areas":[]}` objects directly to a pager or place them in `messages`, with no wrapper. Explicit `{"type":"map","title":"Route","dimension":"minecraft:overworld","geometry":{"points":[[0,64,0]],"lines":[{"points":[[0,64,0],[32,64,0]]}],"areas":[{"points":[[0,64,0],[32,64,0],[32,64,32]]}]}}` objects also work in `messages`. Point objects accept `position` or `pos`, plus `name/color/text_color`; lines/polygons use `points/name/color/text_color`. Coordinates must be numerical triples; lines need ≥2 vertices, polygons ≥3. Omitted dimension means the current dimension at viewing time. Per map: ≤128 vertices/16 lines and polygons; per message: ≤4 maps/256 vertices, subject to the server channel-text allowance. Invalid objects remain text. Pagers draw low-resolution previews only for visible cards, including partially visible ones; details allow zoom/pan. Client terrain order is Xaero→FTB Chunks→AFN→grid; other dimensions/unknown terrain use grid, with no forced chunk loading. Bridges/DP show summaries only.

## 13. Dashpanels: AFN Modules

Modules use the Panel Wrench property GUI, Panel Link two-slot frequencies and native animation/module-moving tools. Hover over an item and press V for explanations. Names identify channels in panel expressions across the **entire panel network**, including merged bases and cable connections, and should be unique. Native modules have no AFN content; only `strength($.name)` can read their maximum output strength. Applicable settings other than colors support output syntax; invalid/missing sources stop output rather than retaining old results.

| Module | Function / key settings |
| --- | --- |
| Standard/Long/Horizontal/Long Horizontal Control Slider | Scalar, default 0–100; bounds, integer mode, strength, condition, output syntax, nodes, sensitivity and name display; slider/needle/scale colors. Long sensitivity defaults to 0.4, standard to 1. Nodes accept `20,50,80`, arrays or expressions. Reaching a node stops the current drag; drag again to pass it. Holding right-click + wheel uses half sensitivity and ignores nodes |
| Joystick | `[x,y]`, default corners `[-1,-1]` to `[1,1]`; integer/condition/strength/output syntax. Memory defaults off: release returns at constant speed to the nearest node (default `[0,0]`); memory on retains the position. Nodes accept `x,y` / `[[x,y],...]` |
| Button / Switch / Push Button | Name, content, strength and button-pressed color. Buttons pulse on short press, stay active on long press, stop on release; Switch/Push Button clicks toggle sustained activation |
| Fan/Circular Gauge | Receives one number; name display, bounds, background/needle/scale colors; out-of-range values display at the endpoints |
| Small/Large Radio; Small/Large Information Board | Latest chat (avatar/name/content) or directly displayed content; background/text colors and adaptive layout. Right-click a radio to clear messages; blank without a message |
| Radar/Large Radar | Shared point/line/area format centered on the module's world position; rotation, scale, background/grid/points/fixed points and colors; no terrain or automatic zoom; default radius 64 blocks |
| Vertical/Horizontal and Long LCD Energy Columns | Segmented battery columns, default 0–100. Two nodes divide three sections; blank uses equal thirds. Low/middle/high default to **red/yellow/green**. Bounds/nodes accept expressions; per-section colors |
| Channel Placeholder | Flat 1×1 module receiving value/strength for other modules to reference by name; configurable color |

Slider/joystick “Pulse on change” defaults on: stays active and updates during operation, then adds a 2-tick final-value pulse on release. A true condition can also maintain activation. Initialization/reloading/configuration changes do not create change pulses. Receiving displays retain their latest data; signal loss does not clear it.

## 14. Schematic frequency editor

Choose **Select blueprint** at the top left to browse `schematics/` and `Sable-Schematics/`. Search by folder or file name. Double-click a file or press Enter to open it. The editor saves a copy in the same folder by default. Enter a name at the bottom or enable **Replace** to overwrite the original.

**Blueprint Frequency Editor**: supports Create and Sable. Recursively recognizes native/AFN/nested-item/hidden-face frequencies; search frequency bands/items/location types, collapse groups and press Space to edit real boards. Entirely empty groups are hidden; an empty slot in an existing group accepts any item. The authorization tab binds to yourself in one click and shares via the player list. The edit tab adds/changes dot-separated prefixes/suffixes and globally replaces text in primary frequencies/aliases. Unverified copies do not inherit the original owner. After the server confirms the actual printer, AFN-verified schematics bind to that printer and preserve ACL, without restricting who may build. Runtime device identities/long-signal leases and unknown inventories are not copied.

## 15. Tickets and access

Craft a blank Ticket Die from two Brass Sheets, a Zinc Block, a Transmitter, Redstone Dust and four Iron Nuggets. Set the shared pair of frequency boards at the Mold Workbench, save your ticket design, then insert the blank die to cast it. You can recast an existing die with the current design. Engrave the two sides independently, or copy a face from one side to the other. Right-click an idle Mechanical Press with the die to install it, then feed blank tickets onto a Depot or Belt two blocks below the press. Supply rotational power and activate the die’s issue frequency to print the tickets. Sneak-right-click the idle press with an empty hand to remove the die. Ticket Validators check the ticket selector, validator-board address/matching rules and issuer identity admission. On success, the validator stores the ticket before deducting it from the player; failure/full ticket inventory consumes nothing and does not activate. Auth Card Readers accept a held ticket. Empty-hand validation requires Auto Verify on the matching entry in a Wallet or Card Holder. Identity Pillars control admission by identity/authorization. The server checks permissions and ticket deduction atomically.

Installing the first frequency board claims the workbench. Remove both boards to release it. Tickets come in verification, currency, futures and free-form types. A Card Holder can turn a verification ticket into a reusable credential. The Ticket Wallet combines currency cards with the same issuer and frequency pair and returns the spare holder. It has 20 pockets. Shift-click to store items, or withdraw one, a stack or a specified quantity.

## 16. CC:Tweaked and add-ons

**CC:Tweaked**: raw `afn_bridge` peripheral or `require("afn")` package; device discovery/sessions, channel listing, raw/effective values and strength, value changes, pulse/sustained activation, send/receive/frequencies, event subscriptions, screen rectangles/interaction, persistent/temporary configuration, capabilities/permissions and error codes. See the [Lua manual](./FUNCTIONS.en.md). Access channels by their actual GUI names; connected computers can read, activate, and configure channels. Authorized players edit authentication boards in game.

```lua
local afn = require("afn")
for _, ch in ipairs(afn.channels()) do print(ch.name, ch.primary_frequency) end
assert(afn.set_value("notice", "The train is arriving").success)
assert(afn.pulse("notice", 15, 20).success)
```

Encode maps and mixed arrays with `textutils.serializeJSON(data, {unicode_strings=true})`, then decode the result with `textutils.unserializeJSON(v.value)`. [Map marker example](./FUNCTIONS.en.md#cc-json)

**Synaxis**: activation input, value input and value output; ports support Real/Boolean/Vec3/Quaternion as applicable, with matching types at both ends. Bridges can bind redstone relative to the screen's front/back/left/right/up/down. **Public API**: `com.createafn.api.channel`, API 1.1 / AFN 1.1.6+; depend with `compileOnly`, install complete AFN at runtime, and do not bundle API classes in addons. Stable device/channel UUIDs; server-main-thread `attach`; `setTransmission` on changes; read received data by `changeVersion`; update frequency/mode/position; temporary `detach`, permanent `close`. Leave long-signal admission/quota management to AFN.

## 17. Server API

Use permission level 4 for `/afn server`. `AFNMoney` settles funds carried by online players. `AFNSignals` broadcasts by frequency. `AFNChannels` works with device and channel UUIDs. `AFNWorld` powers loaded blocks and applies automatic output. Call the APIs on the server thread. A successful `purchase` already delivers the goods. [Commands and examples](https://github.com/zhengkanqin/AFN-WIKI/blob/main/API/server/README.en.md)

## 18. Troubleshooting

1. Check sender and receiver modes and both slots. For protected channels check the boards, owners and sharing rules.
2. Compare the raw value, expression result and strength. Check types, paths, units and coordinate systems.
3. If only the value changed, trigger the sender. Check long-signal switches and quotas on both sides for remote chunks.
4. Check for feedback loops. Read only the fields you need and update when they change.
