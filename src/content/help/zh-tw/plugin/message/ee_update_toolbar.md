# EE\_UPDATE\_TOOLBAR

更新工具列中按鈕的狀態。您能明確地傳送該訊息或用 [Editor\_UpdateToolbar](../macro/editor_updatetoolbar) 內嵌函式。

```cpp
EE_UPDATE_TOOLBAR
wParam = (WPARAM) (UINT) nCmdID;
lParam = 0;
```

## 參數

`nCmdID`

狀態被詢問的命令的識別符。請參閱 [命令 ID](../cmdid/index)。這個參數目前會被忽略，所有工具列按鈕的狀態都會被更新。

## 返回值

不使用返回值。
