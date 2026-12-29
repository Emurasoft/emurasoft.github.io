# EP\_SYNC\_NOW

如果支持同步功能，则指示插件立即同步。

```
EP_SYNC_NOW
hwnd = hwndView;
wParam = nFlags;
lParam = 0;
```

## 参数

`hwndView`

活动 EmEditor 视图的窗口句柄。

`nFlags`

此标志可以包括以下值的组合。SYNC\_FLAG\_SEND 和 SYNC\_FLAG\_RECEIVE 不能同时指定。

| 值 | 含义 |
| --- | --- |
| SYNC\_FLAG\_SEND | 插件应发送设置。 |
| SYNC\_FLAG\_RECEIVE | 插件应接收设置。 |
| SYNC\_FLAG\_FORCE | 与 SYNC\_FLAG\_RECEIVE 一起使用时，即使设置文件的时间戳很旧，插件也应该接收设置。与 SYNC\_FLAG\_SEND 一起使用时，即使同步文件夹中的设置较新，插件也应该发送设置。 |
| SYNC\_FLAG\_REFRESH\_UI | 插件应在收到设置后更新 UI。 |

## 返回值

返回值被忽略。

如果使用[框架](../framework/index)，收到此消息时会调用类中的函数 `SyncNow`。

## 版本

支持 Version 20.9 或之后的版本。
