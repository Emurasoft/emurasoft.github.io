# EP\_PRE\_TRANSLATE\_MSG

在每个 Windows 消息被转换之前调用。

```
EP_PRE_TRANSLATE_MSG
hwnd = hwndView;
wParam = 0;
lParam = (LPARAM) (MSG*) pMsg;
```

## 参数

`hwndView`

EmEditor 视图的窗口句柄。

`pMsg`

指向被转换之前的窗口消息的指针。

## 返回值

如果返回值是 TRUE，该消息不会再被转换或分派，也不会发送给其余的插件。如果返回值是 FALSE，EmEditor 会继续处理该消息。

如果使用[框架](../framework/index)，收到此消息时会调用类中的函数 `PreTranslateMessage`。有关示例，请参阅[处理按键 (教程)](../tutorial/keys)。

## 支持版本

支持 EmEditor 6.00 或之后的版本。
