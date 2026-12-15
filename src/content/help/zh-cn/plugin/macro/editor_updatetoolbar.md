# Editor\_UpdateToolbar

在工具栏中更新一个按钮的状态。你能直接用该内联函数或明确地发送 [EE\_UPDATE\_TOOLBAR](../message/ee_update_toolbar) 消息。

```cpp
void Editor_UpdateToolbar( HWND hwnd, UINT nCmdID );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nCmdID`

指定按钮的命令 ID。无论此值如何，EmEditor 都会更新所有工具栏按钮的状态。

## 返回值

不使用返回值。
