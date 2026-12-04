# EE\_DO\_IDLE

刷新工具列，視窗標題，標簽頁及其他。您能明確地發送該消息或用
[Editor\_DoIdle](../macro/editor_doidle) 內嵌函式。

```cpp
EE_DO_IDLE
wParam = (WPARAM) (BOOL) bResetTab;
lParam = (LPARAM) 0;
```

## 參數

_bResetTab_

重設標簽。

## 返回值

不使用返回值。

## 支持版本

支持 EmEditor 6.00 或之後的版本。
