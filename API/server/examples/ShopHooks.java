package example.afn;

import com.createafn.api.channel.ChannelFrequencyPair;
import com.createafn.api.channel.ChannelValue;
import com.createafn.api.server.AFNChannels;
import com.createafn.api.server.AFNMoney;
import com.createafn.api.server.AFNSignals;
import com.createafn.api.server.AFNWorld;
import java.util.List;
import java.util.UUID;
import net.minecraft.core.BlockPos;
import net.minecraft.server.MinecraftServer;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.Items;

/** 示例中的玩家、价格、奖励、信道 ID 和方块位置均由服务端业务确定。所有回调在服务器主线程运行。 */
public final class ShopHooks {
    private static final String CURRENCY = "example:rail";

    private ShopHooks() {}

    /** 商店一次扣 23 铁路券并将两块面包放进背包。预检不预留资金，成交时还要确认 ok()。 */
    public static AFNMoney.Result bread(MinecraftServer server, UUID buyer, boolean preview) {
        return AFNMoney.purchase(server, buyer, CURRENCY, "23",
                List.of(new ItemStack(Items.BREAD, 2)), preview);
    }

    /** 上层应在调用前核对任务记录，只在 ok() 后标记已领。 */
    public static AFNMoney.Result reward(MinecraftServer server, UUID player) {
        return AFNMoney.give(server, player, CURRENCY, "50");
    }

    /** 纯服务类消费由业务系统先确认可以交付，再发起扣款。 */
    public static AFNMoney.Result fare(MinecraftServer server, UUID player) {
        return AFNMoney.take(server, player, "example:port", "0.3");
    }

    public static AFNMoney.Status staffPass(MinecraftServer server, UUID player) {
        return AFNMoney.issueTicket(server, player, "example:pass", 1);
    }

    public static void announce(ServerLevel level) {
        var address = AFNSignals.frequency(level.getServer(), "station.notice");
        AFNSignals.send(level, "example:station/notice", address, 12, ChannelValue.text("三号站台"), 40);
    }

    /** 复用真实物品和组件。持续发信后以同一维度和来源名调用 AFNSignals.stop。 */
    public static void setRoute(ServerLevel level, ItemStack first, ItemStack second, boolean open) {
        String source = "example:station/route";
        if (open) AFNSignals.set(level, source, ChannelFrequencyPair.of(first, second), 15);
        else AFNSignals.stop(level, source);
    }

    public static AFNChannels.Device inspect(ServerLevel level, BlockPos controller) {
        return AFNChannels.describe(level, AFNChannels.at(controller));
    }

    /** 从 inspect 的结果保存设备 ID 与信道 ID，后续不靠可改名的显示文本定位。 */
    public static AFNChannels.Result setDestination(ServerLevel level, UUID device, UUID channel) {
        return AFNChannels.drive(level, AFNChannels.byId(device), channel, ChannelValue.location(160, -61, 75),
                "example:station/destination", 15, 20);
    }

    public static boolean chime(ServerLevel level, BlockPos noteBlock) {
        var result = AFNWorld.output(level, noteBlock, ChannelValue.text("{\"note\":14}"));
        return result.ok() && AFNWorld.power(level, noteBlock, "example:station/chime", 15, 4);
    }
}
