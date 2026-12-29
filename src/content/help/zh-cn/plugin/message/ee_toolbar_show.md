# EE\_TOOLBAR\_SHOW

显示或隐藏一个自定义工具栏。你能明确地发送该消息或用 [Editor\_ToolbarShow](../macro/editor_toolbarshow) 内联函数。

```cpp
EE_TOOLBAR_SHOW
(UINT)wParam = nToolbarID
(BOOL)lParam = bVisible
```

## 参数

`nToolbarID`

指定要显示或隐藏的工具栏。这会是 EE\_TOOLBAR\_OPEN 消息的返回值。

`bVisible`

如果要显示工具栏，指定 TRUE；如果要隐藏工具栏，指定 FALSE。

## 返回值

如果消息成功并且工具栏状态被改变，返回值是 TRUE。如果消息不成功或工具栏状态没有更改，返回值是 FALSE。

## 支持版本

支持 EmEditor Professional 7.00 或之后的版本。
