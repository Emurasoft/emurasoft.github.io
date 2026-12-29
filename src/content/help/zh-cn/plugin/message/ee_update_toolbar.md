# EE\_UPDATE\_TOOLBAR

更新工具栏中按钮的状态。你能明确地发送该消息或用 [Editor\_UpdateToolbar](../macro/editor_updatetoolbar) 内联函数。

```cpp
EE_UPDATE_TOOLBAR
wParam = (WPARAM) (UINT) nCmdID;
lParam = 0;
```

## 参数

`nCmdID`

要查询其状态的命令的标识符。查看
[命令 ID](../cmdid/index)。该参数当前被忽略，所有工具栏按钮的状态都会被更新。

## 返回值

不使用返回值。
