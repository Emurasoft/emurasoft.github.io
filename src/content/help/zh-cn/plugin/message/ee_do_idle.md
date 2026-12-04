# EE\_DO\_IDLE

刷新工具栏，窗口标题，标签页及其他。你能明确地发送该消息或用
[Editor\_DoIdle](../macro/editor_doidle) 内联函数。

```cpp
EE_DO_IDLE
wParam = (WPARAM) (BOOL) bResetTab;
lParam = (LPARAM) 0;
```

## 参数

_bResetTab_

重置标签。

## 返回值

不使用返回值。

## 支持版本

支持 EmEditor 6.00 或之后的版本。
