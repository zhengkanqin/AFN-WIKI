# AFN 2.2.0 for servers

[中文手册](README.md) · [Server overview](https://zhengkanqin.github.io/AFN-WIKI/index.en.html#server-api) · [CurseForge](https://www.curseforge.com/minecraft/mc-mods/create-advanced-frequency-network) · [Example definitions](create_afn-issuance.json) · [Java examples](examples/ShopHooks.java) · [Development files](https://github.com/zhengkanqin/AFN-WIKI/tree/main/API)

> Examples may have been tested on a demo build or an older version of AFN. Features and commands may differ in your version.

Use the same AFN runtime on the server and clients. The examples target Minecraft 1.21.1, Java 21, NeoForge 21.1.218 or newer in the 21.1 line and a matching Create 6 release. Commands require permission level 4. Wireless signals, channel controls and block outputs work without any currency definitions.

For WebSocket messages, personal connections and local endpoint permissions, see [Channel Network Module](https://zhengkanqin.github.io/AFN-WIKI/index.en.html#channel-network).

## AFN configuration files

AFN now uses three TOML files. `create_afn-common.toml` contains instance-local settings such as WebSocket endpoint permissions, wireless liveness caching and diagnostic counters. `create_afn-server.toml` contains server rules for long signals, stock-mailbox budgets, structured rules, information flow and blueprint limits. `create_afn-client.toml` contains only the current client's interface and map preferences.

The older `create_afn-network.toml`, `create_afn-diagnostics.toml` and `create_afn-blueprint-server.toml` are merged before the first config load. Explicit values already present in a new file win, including values deliberately set to a default. The old files are deleted only after the merged file is written and verified. If migration fails, the old files are retained. A world's `serverconfig/create_afn-server.toml` still takes priority over the global server file. A legacy blueprint override is merged only into that save's blueprint section.

<a id="start"></a>
## Try a purchase

1. Start a fresh test world. Copy [create_afn-issuance.json](create_afn-issuance.json) to its `serverconfig` directory. In an existing world, merge new entries into the current file. Preserve existing currency IDs, frequencies and payment units.
2. Run the following as an operator with empty inventory space. In the server console omit the leading slash and replace `@s` with an online player's name.

```mcfunction
/afn server reload
/afn server list
/afn server money give @s example:rail 100
/afn server money preview_buy @s example:rail 23 minecraft:bread 2
/afn server money buy @s example:rail 23 minecraft:bread 2
/afn server money balance @s example:rail
/afn server money ticket @s example:pass 1
```

Starting at zero, you should have 100 after the preview, then two loaves and 77 credits after the purchase. The last command issues a staff pass. The sample uses Chinese display names. Change display names as needed and use IDs in commands.

## Issue notes and tickets

The issuer belongs to the world. Back up the world with its player data, `serverconfig/create_afn-issuance.json` and `data/create_afn_server_issuer.dat`. Copying just the JSON file to another world creates a different issuer.

- Each currency binds an ID, a literal frequency and a payment unit on its first successful load. Changing the issuer's display name preserves the issuer's UUID.
- Set `notes` to the denominations and artwork available to wallets and card holders. The first style at each value is the default. Retired designs remain recognizable while the currency is active.
- Use `verify` for a pass, `free` for a written receipt, and `future` for a claim on goods. Stock the warehouse separately.
- Run `/afn server reload` after editing. Invalid changes leave the active catalog in place. The first launch also accepts a file in `defaultconfigs` when the world has no issuance file yet.

## Charge or reward an online player

| Action | Command after `/afn server` | Java entry point |
| --- | --- | --- |
| Check what a player carries | `money balance @s` | `AFNMoney.balances` |
| Pay a reward | `money give @s example:rail 50` | `AFNMoney.give` |
| Collect a fee | `money take @s example:port 0.3` | `AFNMoney.take` |
| Sell two loaves for 23 total | `money buy @s example:rail 23 minecraft:bread 2` | `AFNMoney.purchase` |
| Issue physical notes | `money note @s example:rail 20 2` | `AFNMoney.issueNote` |
| Issue a pass | `money ticket @s example:pass 1` | `AFNMoney.issueTicket` |

AFN counts carried wallets, card holders and loose notes, including the offhand and supported Curios belt wallets. It skips offline saves, storage blocks and nested bags. Rewards go to the first eligible wallet or card holder that can accept the entire amount. If none is available, AFN tries to put physical notes into inventory.

Payments use the configured unit. Withdrawals and physical change require an exact combination of denominations. With denominations 6 and 10 and a payment unit of 2, a wallet can pay 2 or withdraw 12 or 16. It cannot issue 2 in notes.

Use `preview_give`, `preview_take` or `preview_buy` to test the current inventory. A preview reserves nothing. The actual purchase checks the inventory again, debits the total and delivers the goods in one operation. Only mark the order fulfilled after success. A successful purchase has already delivered the goods.

## Broadcast an arrival

```mcfunction
/afn server receiver @s station.notice
/afn server signal send platform 12 40 "server:station.notice" - text Platform 3
```

Install the receiver board in a receiving mailbox before running the second command. Leave the second slot empty. The world sends “Platform 3” at strength 12 for 40 ticks, with no transmitter block. A server receiver board gives its holder no right to issue currency or transmit as the server.

Use `signal all` for the dimensions currently on the server. Ordinary selectors such as `"route.*"` can address multiple receivers. Use a different source name per independent action. Zero ticks keeps a source active. Use `/afn server signal stop platform` to stop that source in the current dimension. Sources do not load chunks or survive a server restart.

## Control a channel or a block

Inspect a loaded mailbox or bridge with `/afn server channel at 100 64 200 list`. Replace the example UUID with a channel ID from the output. The last two commands target example coordinates for a lamp and a rotational speed controller.

```mcfunction
/afn server channel at 100 64 200 drive bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb arrival 15 20 text Platform 3
/afn server world power 101 64 200 lamp 15 40
/afn server world output 102 64 200 up -128
```

`write` changes the stored input. `activate` uses the existing input. `drive` does both. Use device and channel UUIDs for long-lived scripts. Machine output follows the same validation rules as automatic output in AFN. Stopping power leaves previous machine settings in place.

## Java integration

Download [Server API](https://github.com/zhengkanqin/AFN-WIKI/raw/main/API/create_afn-server-api.jar) and [Channel API](https://github.com/zhengkanqin/AFN-WIKI/raw/main/API/create_afn-channel-api.jar) to your project's `libs` directory. Use both for compilation. Keep them out of `mods` and do not bundle their classes.

```groovy
dependencies {
    compileOnly files('libs/create_afn-server-api.jar', 'libs/create_afn-channel-api.jar')
}
```

The four entry points in `com.createafn.api.server` expose `API_MAJOR = 1`. The [ShopHooks.java example](examples/ShopHooks.java) shows the server calls for a sale, a reward, a fare, a pass, an announcement, navigation and a note block.

| Class | Typical use |
| --- | --- |
| `AFNMoney` | Load definitions, check balances, grant rewards and sell goods |
| `AFNSignals` | Create world-owned receivers and broadcast by frequency |
| `AFNChannels` | Inspect or control a loaded device by position or UUID |
| `AFNWorld` | Power a block, apply machine settings or write display text |

Call these methods on the logical server thread. Schedule asynchronous results with `server.execute` and look up the player again by UUID. Determine prices, goods and eligibility on the server. Keep order IDs, claim history and retries in your integration. If a remote request times out, check whether it completed before retrying.

The [full command and result reference in Chinese](README.md) includes authenticated frequency pairs, machine credentials, script integrations and error codes.
