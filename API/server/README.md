# AFN 2.2.0 服务器接入手册

[English](README.en.md) · [Wiki 概览](https://zhengkanqin.github.io/AFN-WIKI/#server-api) · [CurseForge](https://www.curseforge.com/minecraft/mc-mods/create-advanced-frequency-network) · [API 与 Javadoc](https://github.com/zhengkanqin/AFN-WIKI/tree/main/API)

> 文档测试所用的 AFN 可能是 Demo 版或历史版本。功能和命令以你安装的版本为准。

服务器接口第 `1` 版，适用于 Minecraft 1.21.1、Java 21、NeoForge 21.1.218 起和 Create 6。客户端与服务端请安装同一版本的 AFN。已有世界升级时保留原有发行配置。

| 我想做什么 | 最短入口 |
| --- | --- |
| 先在测试服跑一笔交易 | [快速试用](#start) |
| 发行法币、验证票、自由票据或期货 | [配置和换版](#issue) · [示例配置](create_afn-issuance.json) |
| 商店收款并给物品，任务发奖或查询玩家余额 | [随身资金](#money) · [Java 示例](examples/ShopHooks.java) |
| 制作服务器鉴权接收板，向某个频率或全服发信 | [无线广播](#signals) |
| 改一个信箱或桥接器信道的值，单独激活或定时关闭 | [定向操作](#channels) |
| 用 WebSocket 收发桥接器信道值，配置内网放行 | [信道网络元件](https://zhengkanqin.github.io/AFN-WIKI/#channel-network) |

## AFN 配置文件

AFN 现在只使用三份 TOML。`create_afn-common.toml` 保存本机设置，包括 WebSocket 放行地址、无线存活检查缓存和诊断统计。`create_afn-server.toml` 保存服务器规则，包括长信号、存量信箱预算、结构化规则、信息流和蓝图限制。`create_afn-client.toml` 只保存当前客户端的界面偏好和地图来源。

旧版的 `create_afn-network.toml`、`create_afn-diagnostics.toml` 和 `create_afn-blueprint-server.toml` 会在启动前自动合并。已有的新文件值优先，包括主动写成默认值的项目。新文件写入并校验成功后旧文件会删除，迁移失败时保留旧文件。存档 `serverconfig/create_afn-server.toml` 仍优先于全局服务器文件，只有旧的蓝图覆盖文件时才会合并对应的蓝图段。
| 给方块供电，调整转速或写入告示牌 | [世界方块和自动输出](#world) |
| 接入商店、任务脚本或控制台 | [接入方式](#integration) · [验收与排错](#checks) |

<a id="start"></a>
## 1. 快速试用

1. 在客户端和服务端安装同一版本的 AFN，替换旧包后重启。仅通过命令使用时，无需下载开发包。两个 `-api.jar` 只供编译，不能装进 `mods`。
2. 默认配置没有法币。启动一次，在 **当前世界目录** 的 `serverconfig/create_afn-issuance.json` 中填写发行定义。测试服可使用同目录的[示例文件](create_afn-issuance.json)。已有发行配置请合并，保留原有 ID、频率和最小单位。
3. 在控制台执行 `afn server reload`。用拥有 4 级权限的玩家试用以下命令。控制台去掉开头的 `/`，把 `@s` 换成在线玩家名。

```mcfunction
/afn server list
/afn server money give @s example:rail 100
/afn server money preview_buy @s example:rail 23 minecraft:bread 2
/afn server money buy @s example:rail 23 minecraft:bread 2
/afn server money balance @s example:rail
/afn server money ticket @s example:pass 1
```

若初始余额为零且物品栏空间足够，试算后仍有 100，成交后拿到两块面包，余额为 77。最后一条另发一张职员证。**示例中的金额和名称只用于演示。** 在正式服先确定币种 ID、频率和单位，首次成功加载就会为该世界保留这三者的绑定。

首次接入时可以只选需要的一行。发放奖励或结算货款直接调用玩家的随身资金接口，不需要放置信箱或接收板。频率、信道和方块控制在空发行配置下也能独立使用。

| 业务 | 直接调用 | 成功后 |
| --- | --- | --- |
| 任务奖励 | `AFNMoney.give` | 记录已领取 |
| 维修费、车费、押金 | `AFNMoney.take` | 开通已确认能交付的服务 |
| 实物商店 | `AFNMoney.purchase` | 记录订单已交付，商品已经入包 |
| 全站广播 | `AFNSignals.send` | 脉冲自行结束，持续广播用原来源名停止 |
| 将坐标送到指定设备 | `AFNChannels.write` 或 `drive` | 需要同时激活时选 `drive` |
| 改机器配置并触发动作 | `AFNWorld.output` 后接 `power` | 写入受理后才给方块发脉冲 |

### 共同约定

- 命令统一从 `/afn server` 进入，仅允许权限等级 4。普通玩家、普通命令方块、桥接器和 CC:T 没有这组管理命令的权限。服务端脚本只能在已核实身份、订单和价格的入口调用。
- 命令成功通常返回 `1`，`money units` 返回整数余额。拒绝时命令失败，可用 `execute store success` 分支。`<参数>` 必填，`[参数]` 可选，尖括号和方括号不输入。下文的命令表省略 `/afn server `。
- Java 类都在 `com.createafn.api.server`，方法均为 `public static`。四个入口类都提供 `API_MAJOR = 1`。下文 `s` 为 `MinecraftServer`，`p` 为在线玩家的 `UUID`，`level` 为 `ServerLevel`，`pos` 为 `BlockPos`，`id` 和金额参数均为 `String`。命令里的玩家由 `EntityArgument.player()` 选出一人。
- 在逻辑服务器主线程调用，建议从服务器启动完成后开始。异步回调先 `server.execute(() -> { ... })`，再按 UUID 重新定位玩家。不要在服务端主线程等待异步结果。
- 世界坐标属于执行命令时所在的维度。切换维度可用 `/execute in minecraft:the_nether run afn server ...`。按坐标写入或充能不会强制加载区块。
- 强度为整数 `0…15`。持续时间为非负整数游戏刻，通常 20 刻约一秒。`ticks = 0` 表示持续，`strength = 0` 表示撤回同来源的激活。Java 的 `pulse` 要求正时长。来源名 `source` 为 1…128 个字符，无首尾空白、控制字符或格式字符。不同任务用不同来源，例如 `gate_north` 与 `quest_17`。

<a id="issue"></a>
## 2. 发行配置和换版

当前世界的发行文件使用 UTF-8，最大 4 MiB。世界首次缺少文件时，AFN 优先复制游戏目录的 `defaultconfigs/create_afn-issuance.json`，否则写入空配置。已有世界不会被默认文件覆盖。使用 `serverconfig` 中的文件和专用重载命令，不依赖原版 `/reload`。

```json
{
  "issuer_name": "中央车站",
  "currencies": [
    {
      "id": "example:rail", "name": "铁路券", "frequency": "bank.spur", "unit": "1",
      "notes": [
        {"value": "1", "face": "currency_1"},
        {"value": "20", "style": "机车", "face": "currency_4"},
        {"value": "20", "style": "飞艇", "face": "currency_5"}
      ]
    }
  ],
  "tickets": [
    {"id": "example:pass", "name": "职员证", "frequency": "station.access", "type": "verify", "face": "verify_1"}
  ]
}
```

这份简例与快速试用使用的完整示例是两套面额配置，任选其一。完整示例还包含 `example:port`、`example:receipt` 和 `example:iron`。

| 字段 | 规则 |
| --- | --- |
| `issuer_name` | 发行人显示名，默认 `Server`，1…64 字符。真正的发行人 UUID 保存在世界里 |
| `id` | 带命名空间的 ID，最多 128 字符，法币与票券模板之间也不能重名 |
| `name` | 票名，遵循 AFN 铭牌标题规则，最多 64 字符 |
| `frequency` | 单个有效 AFN 字面地址，最长 128 字符，不能用通配选择器。每种法币使用独立地址 |
| `unit` | 最小交易单位。省略时取最小面额，所有面额必须是该单位的正整数倍 |
| `notes` | 每币至少一款。全服最多 64 种法币，合计最多 256 款票面 |
| `value`、`style` | 法币面值和该面值内唯一的票面名。省略 `style` 时为 `default`，最长 48 字符。同面额第一款用于默认出票 |
| `face` | 可填内置 `currency_1` 至 `currency_12`、`verify_1` 至 `verify_12`、`future_1` 至 `future_12`，或直接填入铸模台导出的票面 JSON 对象，保留配色。不要填文件路径 |
| `tickets` | 最多 256 个模板。`verify` 为验证，`free` 用 `value` 保存自由票据内容，`future` 的 `value` 是包含非空物品列表的期货订单 JSON 字符串。`verify` 和 `future` 可另填 `note`。法币统一放在 `currencies` |

配置和接口里的金额建议始终使用十进制字符串，例如 `"0.3"`。正金额最多 128 个字符，不能用负数、科学计数法、千分位或浮点近似值。金额不合单位时拒绝执行，不四舍五入。玩家自发币继续使用原有面额学习规则。

### 配置生效与停印

- `list` 和 `AFNMoney.list(s)` 查看法币，`AFNMoney.templates(s)` 列出票券模板 ID。`reload` 或 `AFNMoney.reload(s)` 重新读盘，Java 调用要处理 `IOException` 和配置校验异常。在线重载失败会保留上一份定义。开服读入失败时暂停本次发行，可在修复文件后重载。
- 同一币种按发行人及完整的频率对认定，颠倒槽位不影响货币身份。玩家发行的同名、同频率文本、同图票不会计入服务器余额。服务器换名和换版不改变存量余额。
- 调整 `notes` 即可增版、换版或停印某个面额。已登记的旧版仍按原值收取，之后从钱包和卡套提取时使用现行票面。整种币移出配置后暂停该币的收付款和提现，恢复原 ID、频率、单位即可重新启用。删除非货币模板会停止新发，已发的旧版验证票仍可验。
- 搬服时一起保留世界的 `data/create_afn_server_issuer.dat` 与发行配置。前者只存发行人、币种绑定和历史票样指纹。新建独立世界即使复制了同一份 JSON，也会得到不同的发行人。
- 每次登录和换版时同步公共法币票面。余额随玩家手里的物品保存。复制完整钱包会连余额一起复制，原有整合包的防复制和存档一致性措施仍然必要。

<a id="money"></a>
## 3. 随身资金和出票

**玩家不用拿着钱包，也不用靠近商店。** 服务端按在线玩家 UUID 直接查询和结算。AFN 不额外记账，不统计发行量，不提供玩家间转账。

| 命令 | 对应 Java 调用 | 行为 |
| --- | --- | --- |
| `list` | `AFNMoney.list(s)`、`AFNMoney.templates(s)` | 发行目录与模板 |
| `reload` | `AFNMoney.reload(s)` | 校验、持久化定义并同步 |
| `money balance <玩家>` | `AFNMoney.balances(s, p)` | 各币种随身合计，互不折算 |
| `money balance <玩家> <id>` | `AFNMoney.balance(s, p, id)` | 单币种余额 |
| `money units <玩家> <id>` | 取 `balance()` 除以该币种的 `unit` | 命令结果为最小单位个数，超出有符号 32 位整数则失败 |
| `money give <玩家> <id> <金额>` | `AFNMoney.give(s, p, id, amount)` | 打款，自动选择载体，必要时给实票 |
| `money preview_give <玩家> <id> <金额>` | `AFNMoney.previewGive(s, p, id, amount)` | 试算打款 |
| `money take <玩家> <id> <金额>` | `AFNMoney.take(s, p, id, amount)` | 按金额扣款，必要时拆票找零 |
| `money preview_take <玩家> <id> <金额>` | `AFNMoney.previewTake(s, p, id, amount)` | 试算扣款 |
| `money buy <玩家> <id> <总价> <物品> <个数>` | `AFNMoney.purchase(s, p, id, total, goods, false)` | 同时扣款和入包，总价不再乘个数 |
| `money preview_buy <玩家> <id> <总价> <物品> <个数>` | `AFNMoney.purchase(s, p, id, total, goods, true)` | 同时检查资金、找零和商品空间 |
| `money note <玩家> <id> <面额> <张数> [票面名]` | `AFNMoney.issueNote(s, p, id, face, style, count)` | 新发指定纸币，直接进物品栏。省略票面名或 Java 传 `""` 选默认款 |
| `money ticket <玩家> <模板ID> <张数>` | `AFNMoney.issueTicket(s, p, template, count)` | 按模板新发票据 |
| 仅 Java | `AFNMoney.note(s, id, face, style)`、`AFNMoney.ticket(s, template)` | 构造单张 `ItemStack`，不写背包。未知模板、面额或票样返回空栈 |

`goods` 是服务端选定的 `List<ItemStack>`，最多 36 项，每项非空。命令的物品参数使用原版物品语法，单次最多一组。`face` 是面额字符串，`style` 为票面名，`count` 为整数。`issueNote` 和 `issueTicket` 的张数范围为 1…3564，同时受实际背包容量和物品堆叠规则约束。纸币每组最多 99 张。

```mcfunction
/afn server money give @s example:port 3.5
/afn server money take @s example:port 0.3
/afn server money note @s example:rail 20 2 "飞艇"
/afn server money ticket @s example:receipt 1
/afn server money ticket @s example:iron 1
```

**指定发钞会增加玩家的总额。** 上面的 `money note` 新发两张 20，玩家多了 40。玩家在钱包或硬质卡套点“选择票面”，滚动选中一款 20 并点击，就会从余额扣除 20 并拿到一张对应纸币，随身总额不变。金额框按默认款精确组合，普通单张拖取选择付得起的最大面额。

### 钱从哪里来，到哪里去

1. 从快捷栏第 1 格到第 9 格，再按主背包、副手、已装备的 Curios 腰带钱包查找。主手属于快捷栏，卡套外层票面只作展示，两者均不会重复计价。箱子、末影箱、嵌套背包和离线存档不参与。
2. 打款进入第一个能完整收下本币的钱包或卡套，未开启自动收纳也有效。已有本币余额的钱包即使 20 格全满也可收。跳过其他币种卡套、验证卡和无空格且无本币的钱包。均不能收时，按现行面额发实票到主背包或快捷栏，优先合并同款。
3. 扣款先用上述载体，再动用散票。钱包 12、卡套 8、副手一张 100，支付 23 后，前两处共扣 20，拆 100 补 3，97 回到第一个可用钱包。随身总额从 120 变为 97。
4. 余额扣款按交易单位，实票必须能精确表示。若面额只有 6、10，单位为 2，钱包可付 2，可取 16 或 12，不能取 2。只带一张 6 且没有可用载体时，付 2 无法找 4。若有两张 6，可交 12 找 10。建议常用币种提供一张等于最小单位的票，便于无钱包玩家使用。
5. AFN 先在物品副本上试算，再核对并提交。余额不足、零钱或商品装不下、物品已变更时不部分成交，也不会向地面抛出零钱。预检不锁定物品，最终以正式调用结果为准。

例如，背包里只有一张 100 的铁路券，其他 35 格全满，也没带钱包或卡套。用 23 买两块面包时，收走 100 只空出一格，无法同时放入 77 的零钱和面包。`preview_buy` 与 `buy` 都会失败，原来的 100 还在。任务和商店应保留未完成状态，等玩家腾出空间后再试。

桌布可以汇总随身法币。收银台、交易台、列车等保留原来的设备交互和资金槽。设备需要实际交出纸币时仍须能组成相应面额。验证票和期货按模板生成，期货模板本身不会替服务器建立仓库、提供库存或完成交割。

### Java 返回值

- `list` 返回 `List<AFNMoney.Currency>`。字段为 `id`、`name`、`frequency`、`unit`、`notes`。每个 `Note` 含 `value` 和 `style`。`templates` 返回 `List<String>`。
- `balances` 返回 `Balances(status, values)`，`values` 为 `Map<String, BigDecimal>`。`issueTicket` 直接返回 `Status`。其余单币查询、试算、扣款、打款和指定发钞返回 `Result(status, amount, balance)`，用 `ok()` 判断。金额为 `BigDecimal`，`amount` 为本次金额的正数值，查询或失败时为 0，`balance` 为操作后或试算后的余额。失败时不要把返回的占位零写成真实余额。
- `OK` 表示完成。`OFFLINE` 表示玩家不可用。`UNKNOWN_CURRENCY`、`INVALID_TICKET`、`INVALID_AMOUNT`、`WRONG_UNIT`、`INVALID_GOODS` 分别表示币种、票据、金额、交易单位或商品参数不合规。
- `INSUFFICIENT` 为余额不足，`NO_SPACE` 为装不下，`INEXACT` 为无法精确组成实票，`SEARCH_LIMIT` 为组合求解超过预算。`CHANGED` 表示物品状态变化或核对失败，`BUSY` 表示同一玩家有操作正在提交。后两种情况重新读取状态再决定是否重试。

<a id="signals"></a>
## 4. 服务器身份与无线广播

每个世界有一个稳定发行人。`AFNSignals.issuer(s)` 返回它的 UUID。服务器可直接向任意普通频率、已指定所属人的鉴权频率、纯 Create 物品频率发信，无需预注册、摆发射器或让某个玩家保持在线。

```mcfunction
/afn server receiver @s station.notice
/afn server signal send platform 12 40 "server:station.notice" - text 三号站台
/afn server signal send gate 15 20 factory.gate -
/afn server signal send nav 15 0 "route.*" - real 160,-61,75
/afn server signal send goods 9 0 "item:minecraft:coal" "item:minecraft:diamond" bool true
/afn server signal stop nav
/afn server signal stop goods
```

`receiver` 把归本世界所有的鉴权接收板放到指定玩家物品栏。请在安装前配置好需要的设备选项，原设备对鉴权板读写、安装与拆除的权限限制仍然有效。普通玩家不能编辑服务器板、用它发信、制模或签发服务器票。用服务器验证票配门禁时，让接收端使用相同服务器鉴权地址，例如示例职员证的 `station.access`。单纯点亮法币发行频率不会生成货币。

### 命令

```text
receiver <玩家> <字面地址>
signal send <来源> <强度> <刻数> <第一槽> <第二槽> [类型 值]
signal all  <来源> <强度> <刻数> <第一槽> <第二槽> [类型 值]
signal stop <来源>
signal stop_all <来源>
```

`send` 作用于当前维度，`all` 对调用时服务器已存在的全部维度分别设置同名来源。每个维度里的来源名唯一，重复设置会替换自己的旧信号，改频时先撤回旧频率。`stop` 只停当前维度，`stop_all` 停全部维度的同名来源。建议给全服事件和本地任务使用不同名称。

| 槽位写法 | 含义 |
| --- | --- |
| `-` | 空槽。发信时两槽不能同时为空 |
| `factory.gate`、`"plain:factory.*"` | 普通板，发送端可用 AFN 选择器 |
| `"server:station.notice"` | 本世界发行人的鉴权频率 |
| `"auth:aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee:station.notice"` | 指定 UUID 身份的鉴权频率，示例 UUID 要换成真实值 |
| `"item:minecraft:coal"` | 指定物品的默认栈。需要自定义组件时通过 Java 传真实栈 |

含 `:`、`*`、中文或空格的字符串参数使用英文双引号。发信与定向写入共享三种值。`text` 后面是整段文字，`\n` 表示换行。`bool` 使用 `true` 或 `false`。`real` 使用一个数或 1…128 个逗号分隔的有限数，坐标写成 `160,-61,75`。省略广播的类型和值只改变强度，接收端保留上次内容。普通板参与时遵循 AFN 双槽无序匹配，纯物品双槽沿用 Create 顺序。

### Java 方法

`pair` 为 `com.createafn.api.channel.ChannelFrequencyPair`，`value` 为同包的 `ChannelValue`。使用 `ChannelValue.text(String)`、`bool(boolean)`、`real(double...)` 或 `location(x,y,z)`，可用 `ChannelValue.asText(value)` 获取文本投影。

| `AFNSignals` 方法 | 返回与用途 |
| --- | --- |
| `issuer(s)` | `UUID`，本世界发行人 |
| `receiver(s, address)` | `ItemStack`，创建一块鉴权接收板，不自动入包。`address` 必须是字面地址 |
| `frequency(s, address)` | `ChannelFrequencyPair`，该服务器地址的单槽频率对 |
| `ordinary(selector)` | 普通发送频率对 |
| `authenticated(owner, selector)` | 指定 `UUID` 的鉴权发送频率对。服务器群发选择器可传 `issuer(s)` 作为 `owner` |
| `set(level, source, pair, strength)` | 持续强度，零撤回 |
| `pulse(level, source, pair, strength, ticks)` | 定时强度 |
| `send(level, source, pair, strength, value, ticks)` | 写值并发信，`value` 可为 `null` |
| `broadcast(s, source, pair, strength, value, ticks)` | 对当前各维度发信 |
| `stop(level, source)` | `boolean`，是否撤回已存在的来源 |
| `stopAll(s, source)` | 撤回各维度的该来源 |

双槽用 `ChannelFrequencyPair.of(first, second)`，只用一个槽可以传 `ItemStack.EMPTY` 或使用 `ChannelFrequencyPair.single(stack)`。不要把一个有组件的真实栈替换成同名物品。多个来源按最高强度合并，携值来源沿用 AFN 仲裁规则。

广播覆盖范围内已加载的接收端，不创建发信方块和区块加载票。服务器来源不受实体距离约束。持续信号会被后加载的接收端发现，已结束的短脉冲不补发。大消息受 `information_flow` 预算控制，完整发布后才开始计算脉冲时长。撤回会丢弃该来源的待发内容。成功调用表示信号已设置或排队，不保证有设备收到。停服后由任务系统根据剧情进度重新发布。

<a id="channels"></a>
## 5. 定向操作一个信道

要让全网听到公告，用上一节的无线广播。要改指定桥接器的某一行，先查设备拿到信道 UUID。改名不会改掉该信道 ID。

```mcfunction
/afn server channel at 100 64 200 list
```

查到设备和信道 ID 后可用下列命令。示例中 `aaaaaaaa-…` 是设备 UUID，`bbbbbbbb-…` 是信道 UUID，均需换成查询结果。

```mcfunction
/afn server channel at 100 64 200 write bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb real 160,-61,75
/afn server channel id aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa activate bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb quest 15 20
/afn server channel at 100 64 200 drive bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb notice 12 0 text 三号站台
/afn server channel at 100 64 200 activate bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb notice 0 0
```

下表中 `<目标>` 为 `at <x> <y> <z>` 或 `id <设备UUID>`，`target` 对应 `AFNChannels.at(pos)` 或 `AFNChannels.byId(deviceUUID)`。信道 ID 在 Java 中为 `UUID`。

| 命令 | `AFNChannels` 方法 |
| --- | --- |
| `channel <目标> list` | `describe(level, target)` |
| `channel <目标> write <信道UUID> <类型> <值>` | `write(level, target, channel, value)` |
| `channel <目标> activate <信道UUID> <来源> <强度> <刻数>` | `activate(level, target, channel, source, strength, ticks)` |
| `channel <目标> drive <信道UUID> <来源> <强度> <刻数> <类型> <值>` | `drive(level, target, channel, value, source, strength, ticks)` |

- `describe` 返回 `Device(status, id, position, channels)`。每行 `Channel(id, name, value, strength)` 中的值是输出语法求值前的存储内容，可能为空。强度是当前有效强度。命令仅显示内容摘要，Java 可读完整值。
- `write` 改存储值，不增删激活来源。`activate` 沿用现有值，`drive` 一次完成写入和激活。普通 `write` 不模拟玩家点击产生的编辑脉冲，设备自身的条件规则、输出强度、自动读取和其他来源仍然生效。自动读取下次采样可能覆盖外部写值。
- 支持已加载桥接器和标准、调谐、定向信箱。多方块屏幕点任一成员都会定位主屏。信箱返回一行 `mailbox`。允许发信的信箱将外部激活并入本地发送，纯接收信箱并入收信输出。物流、存量、手持终端等其他设备使用频率广播或现有自动输出适配器。
- 按 ID 定位适合持久脚本，按坐标只定位该处当前设备，仍校验信道 ID。没有重名猜测或强制加载。定向激活会在设备卸载、拆除或桥接器运行状态重建时结束。写入的存储值遵循原设备保存规则。
- 写操作返回 `Result(status, strength)`。使用 `ok()` 判断是否受理。`OK` 表示操作已接受，配置的输出强度可能仍为 0。`UNLOADED` 表示未加载或当前维度没有这个在线设备，`NOT_DEVICE` 表示此处没有支持的设备，`AMBIGUOUS` 表示设备 ID 重复，`UNKNOWN_CHANNEL` 表示信道不存在。`INVALID_VALUE`、`READ_ONLY`、`CONFLICT`、`SOURCE_LIMIT` 分别对应值不适用、旧只读类型、同刻写入争用和激活来源达到上限。不要用删信道来重试。

<a id="world"></a>
## 6. 世界方块与 AFN 自动输出

以目标方块本身的坐标调用。给红石灯输入 15 级信号、把转速控制器调到反向 128、让音符盒发声以及写入两行告示牌，分别可以这样做。

```mcfunction
/afn server world power 100 64 200 story 15 40
/afn server world output 101 64 200 up -128
/afn server world output 102 64 200 up {"note":14}
/afn server world power 102 64 200 chime 15 4
/afn server world display 103 64 200 交易开放\n三号站台
```

| 命令 | `AFNWorld` 方法 | 结果 |
| --- | --- | --- |
| `world power <x y z> <来源> <强度> <刻数>` | `power(level, pos, source, strength, ticks)` | `boolean`。给宿主弱红石输入，`0 0` 撤销 |
| 同上，强度与刻数都填 `0` | `release(level, pos, source)` | `boolean`，只撤回这个位置的该来源 |
| `world output <x y z> <面> <原始内容>` | `output(level, pos, value)` | `Output`。Java 简版使用 `UP` 和空凭据 |
| `world authorized <x y z> <面> <第一槽> <第二槽> <原始内容>` | `output(level, pos, face, value, credential)` | `Output`。Java 显式指定 `Direction` 与 `ChannelFrequencyPair`，无凭据用 `ChannelFrequencyPair.empty()` |
| `world display <x y z> <文字>` | `display(level, pos, text)` | `Output`。仅尝试 Create 显示目标，支持多行 |
| `world release <x y z> <面>` | `releaseOutput(level, pos, face)` | `void`。撤回服务器在该面的持续机器控制，不恢复之前写入的普通配置 |

**充能时，目标收到各来源与原有红石输入中的最高强度。** 一个来源撤回时其他来源继续生效。输入只作用于宿主，不向周围六面供电。宿主自行产生的输出仍按游戏规则处理。新设输入时，空气和未加载位置会返回 `false`。撤回不存在的来源也会返回 `false`。同一来源可以在区块卸载期间撤回，区块重载后目标会重新检查输入。换成另一种方块会清理该处输入。停服后如需恢复持续充能，由任务系统重新设置。红石灯等方块可能按自己的逻辑延迟熄灭。

**自动输出沿用游戏内帮助页列出的机器语法。** `<面>` 为目标方块的 `up`、`down`、`north`、`south`、`east`、`west`。尾部直接传 JSON 或机器支持的简写，例如 `{"speed":-128}`。`world authorized` 的两个凭据槽使用第 4 节的写法。保留适配器的范围、目标、来源凭据和占用校验。不能写任意 NBT。没有机器适配器时会尝试 Create 显示目标。可选模组相关字段仅在对应模组和适配器加载时可用。雷达、炮座、推进器等持续控制按位置和面区分，服务器与同面的物理信箱分开占用。

`Output(status, adapter, reason, detail)` 的 `ok()` 同时接受 `APPLIED` 和 `UNCHANGED`。`REJECTED` 时查看 `reason` 及 `detail`。`UNLOADED`、`NO_BLOCK`、`UNSUPPORTED` 依次表示位置不可用、空气和没有可用目标。输出成功代表配置已受理或已交给显示目标，设备是否真的运转仍取决于动力、红石和自身条件。需要先写配置再充能时，按示例 `ShopHooks.chime` 检查写入成功后再发脉冲。两次调用分别生效。

`world power ... 0 0` 撤去电力，`world release` 释放持续控制。两者各管各的，普通转速值要改回去就再写一次目标速度。

<a id="integration"></a>
## 7. 整合包、商店与任务怎么接

### NeoForge 模组或同进程服务端插件

从 [API 目录](https://github.com/zhengkanqin/AFN-WIKI/tree/main/API) 下载 [Server API](https://github.com/zhengkanqin/AFN-WIKI/raw/main/API/create_afn-server-api.jar) 和 [Channel API](https://github.com/zhengkanqin/AFN-WIKI/raw/main/API/create_afn-channel-api.jar)，放入接入项目的 `libs`。后者提供信道值和频率对。运行时由完整的 AFN 提供实现。

```groovy
dependencies {
    compileOnly files('libs/create_afn-server-api.jar', 'libs/create_afn-channel-api.jar')
}
```

接入模块若必须使用本手册的功能，可将 `create_afn` 的运行依赖声明为 `[2.2.0,)`。如需可选接入，将引用 AFN 的类单独放在适配层，确认服务器接口存在后再加载。完整示例见 [ShopHooks.java](examples/ShopHooks.java)。

```java
var result = AFNMoney.purchase(server, playerId, "example:rail", "23",
        List.of(new ItemStack(Items.BREAD, 2)), false);
if (result.ok()) {
    // 这里只记录成交。两块面包已经入包。
    markOrderPaid(orderId, result.balance());
} else {
    showOrderFailure(orderId, result.status().name());
}
```

`markOrderPaid` 和 `showOrderFailure` 由商店实现。商品、数量、总价和玩家 UUID 都应由服务端根据订单确认。商店自己维护订单号、限购、领取记录与重试状态。预览和正式提交之间有可能发生背包变化。正式调用返回成功后，不要再次发货。若外部系统超时且成交结果未知，先核对原订单，避免重复扣款或打款。

### 控制台、任务命令和服务器脚本

只允许执行命令的系统可直接使用第 3～6 节的命令。以玩家作为 `@s` 时，先由受信任的 4 级命令源执行 `execute as`。多人目标会对每人分别运行一次命令。下面的示例只需创建一次计分板目标，`Alex` 改成实际玩家名。

```mcfunction
/scoreboard objectives add afn_result dummy
/execute as Alex store result score @s afn_result run afn server money units @s example:port
/execute as Alex store success score @s afn_result run afn server money buy @s example:rail 23 minecraft:bread 2
```

第一条查询在最小单位为 0.1、余额为 3.5 时返回 35。第二条把这次购买是否成功存入同一个分数，成功为 1，失败为 0。余额可能刚好为零，不能用余额整数判断命令是否成功。普通 2 级命令方块或低权限任务上下文无法直接调用管理命令。

若服务端脚本环境允许访问 Java 类，也可在其服务端事件中调用同一套方法。以下为可嵌入现有任务处理器的 KubeJS 风格函数，传入服务端玩家对象，回调所在事件和领奖标记由整合包管理。

```javascript
function payFreightReward(player) {
    const Money = Java.loadClass('com.createafn.api.server.AFNMoney')
    const result = Money.give(player.getServer(), player.getUUID(), 'example:rail', '50')
    return { paid: result.ok(), code: String(result.status()), balance: String(result.balance()) }
}
```

如果脚本环境屏蔽类加载，使用其可信控制台命令入口或同进程适配模组。独立网站和管理进程需要通过服务器已有的管理桥接调用命令，或让服务端适配层把订单投递到游戏主线程。AFN 本身不开 HTTP 端口，不接收客户端自报的金额或授权请求。接入方应将允许的业务操作固定下来，不能把玩家输入拼成管理员命令。

一次实物购买只结算一位在线玩家的一种货币。多币购物车、退款和任务重试由商店或任务系统管理。

<a id="checks"></a>
## 8. 验收与排错

| 现象 | 优先检查 |
| --- | --- |
| `list` 为空 | 当前世界的 `serverconfig` 路径、`reload` 回报、服务端日志里的配置错误。空白世界默认不发行示例币 |
| 指令不存在或没有权限 | 服务端是否安装 AFN 2.2.0，命令源是否达到 4 级。Java 接入是否发生在服务器主线程 |
| 同名票不计价 | 核对发行人 UUID、完整频率和已登记票面。查看当前币种是否仍启用 |
| 余额足够却无法成交 | 先用 `preview_take` 或 `preview_buy` 看结果，区分最小单位、实票组合、背包空间和商品容量 |
| 信号发出但设备不响应 | 核对维度、实际加载状态、两槽顺序、鉴权 UUID、收信开关、输出强度表达式，以及同来源名是否被其他任务替换 |
| 设备强度没有回到零 | 查询其他信号来源、持续激活、红石输入和设备配置。单独撤回一个来源不会清除其他来源 |
| 定向写值后又变回去 | 查看自动读取、无线入站、同刻玩家编辑及结构化输出规则。`describe` 读的是输入值 |
| 机器输出失败 | 查看 `status`、`adapter`、`reason`、`detail`，按当前设备的 AFN 自动输出语法检查字段、范围、方向、占用与凭据 |

Java 调用的无效来源、空频率、非法选择器、超出范围的强度、无效时长和不安全文本可能抛出 `IllegalArgumentException`。错误的线程或尚未就绪的服务器会抛出 `IllegalStateException`。调用方应在服务器启动完成后执行，避免关服期间创建新来源。

### 验证范围

- 示例 Java 仅依赖公开 SDK 和游戏编译环境。发行定义、停印换版、历史票样、同名玩家币和最小单位有独立回归检查。
- 独立 GameTest 服务端使用 NeoForge 21.1.218、Create 6.0.9 和模拟玩家。覆盖换版与停印、菜单选版与重复提交、跨钱包和卡套找零、购物与空间不足、桌布结算、收银台小数找零、权限、广播和定向信道、排队脉冲、世界充能、机器输出、告示牌换行。
- 额外加载 Curios 9.5.1，验证腰带钱包菜单打开时接收打款、预览扣款，以及同卡套和副手纸币合并结算。
- 接入正式服前，建议用实际整合包和两名玩家复核客户端票面同步、任务防重、权限配置和可选机器。KubeJS 示例需要接到整合包实际使用的服务端事件。
