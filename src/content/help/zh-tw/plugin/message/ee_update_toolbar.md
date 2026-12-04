# EE\_UPDATE\_TOOLBAR

在工具列中更新一個按鈕的狀態。您能明確地發送該消息或用 [Editor\_UpdateToolbar](../macro/editor_updatetoolbar) 內嵌函式。

```cpp
EE_UPDATE_TOOLBAR
wParam = (WPARAM) (UINT) nCmdID;
lParam = 0;
```

## 參數

_nCmdID_

狀態被詢問的命令的識別符。檢視
[命令 ID](../cmdid/index)。

## 返回值

不使用返回值。
