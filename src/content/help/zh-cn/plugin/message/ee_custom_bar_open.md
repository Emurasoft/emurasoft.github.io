# EE\_CUSTOM\_BAR\_OPEN

打开自定义分栏。如果在同一位置已经打开了其他自定义分栏，新的自定义分栏会作为标签页添加。如果同一客户端窗口的自定义分栏已经打开，EmEditor 会将其置于最前。你能明确地发送该消息或用 [Editor\_CustomBarOpen](../macro/editor_custombaropen) 内联函数。

```cpp
EE_CUSTOM_BAR_OPEN
wParam = 0;
lParam = (LPARAM) (CUSTOM_BAR_INFO*) pCustomBarInfo;
```

## 参数

`pCustomBarInfo`

指针指向 [CUSTOM\_BAR\_INFO 结构](../structure/custom_bar_info)。

## 返回值

返回值是一个自定义分栏 ID。这个 ID 是必要的当用 EE\_CUSTOM\_BAR\_CLOSE 消息来关闭该自定义分栏时。如果消息不成功，返回值则是零。如果同一客户端窗口的自定义分栏已经打开，则返回该自定义分栏的 ID。

## 支持版本

支持 EmEditor 6.00 或之后的版本。
