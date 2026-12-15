# EE\_DO\_IDLE

重新整理工具列，視窗標題，標籤頁及其他。您能明確地發送該消息或用
[Editor\_DoIdle](../macro/editor_doidle) 內嵌函式。

```cpp
EE_DO_IDLE
wParam = (WPARAM) (BOOL) bResetTab;
lParam = (LPARAM) 0;
```

## 參數

`bResetTab`

重設標籤。

## 返回值

不使用返回值。

## 支援版本

支援 EmEditor 6.00 或之後的版本。
