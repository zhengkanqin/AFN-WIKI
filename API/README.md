# AFN 2.1.0 开发包 / Development kits

[CurseForge](https://www.curseforge.com/minecraft/mc-mods/create-advanced-frequency-network) · [开发包校验值 / SDK checksums](SHA256SUMS.txt)

> 文档测试所用的 AFN 可能是 Demo 版或历史版本。功能和命令以你安装的版本为准。
>
> Examples may have been tested on a demo build or an older version of AFN. Features and commands may differ in your version.

Minecraft 1.21.1 · Java 21 · NeoForge 21.1.218+ · Create 6。客户端和服务端需安装同一版本的 AFN。Create 6.0.10 自身需要 NeoForge 21.1.219 或更新版本。

[服务器接入手册](server/README.md) · [Server guide](server/README.en.md) · [信道开发手册](CHANNEL.md) · [Wiki](https://zhengkanqin.github.io/AFN-WIKI/#server-api)

| 我要做什么 | 从这里开始 |
| --- | --- |
| 服主试用法币、通行证和服务器广播 | [命令示例](server/README.md#start) · [发行配置 JSON](server/create_afn-issuance.json) |
| 从任务、商店或剧情系统调用 AFN | [Java 示例](server/examples/ShopHooks.java) · [接口和返回值](server/README.md#money) · [脚本接入](server/README.md#integration) |
| 让附属模组里的设备接入无线网络 | [Channel API 快速开始](QUICKSTART.md) · [接口参考](API_REFERENCE.md) · [兼容说明](COMPATIBILITY.md) · [设备示例](examples/required/ExampleChannelDevice.java) |
| 把 AFN 设为可选依赖 | [可选集成示例](examples/optional/README.md) |

## 仅供开发使用 / Development files

| 接口 | 编译用 JAR | IDE 文档 |
| --- | --- | --- |
| Server API 1 | [create_afn-server-api.jar](https://github.com/zhengkanqin/AFN-WIKI/raw/main/API/create_afn-server-api.jar) | [Server Javadoc](https://github.com/zhengkanqin/AFN-WIKI/raw/main/API/create_afn-server-api-javadoc.jar) |
| Channel API 1.1 | [create_afn-channel-api.jar](https://github.com/zhengkanqin/AFN-WIKI/raw/main/API/create_afn-channel-api.jar) | [Channel Javadoc](https://github.com/zhengkanqin/AFN-WIKI/raw/main/API/create_afn-channel-api-javadoc.jar) |

Server API 使用 Channel API 的频率对和信道值，接入服务器时请同时下载两份编译包。仅开发普通信道设备时，可以单独引入 Channel API。Javadoc 供 IDE 查阅。

```groovy
dependencies {
    compileOnly files('libs/create_afn-server-api.jar', 'libs/create_afn-channel-api.jar')
}
```

**运行游戏时安装完整 AFN。** 上表四个文件都不要放进 `mods`，也不要打入附属模组。使用命令的服主无需下载任何开发包。Channel API 的使用许可见 [LICENSE-API.txt](LICENSE-API.txt)。

Server integrations need both API JARs on the compile classpath. Device integrations that only use channels need the Channel API. Install the full AFN mod at runtime. Keep the development files out of `mods` and out of your own mod JAR.
