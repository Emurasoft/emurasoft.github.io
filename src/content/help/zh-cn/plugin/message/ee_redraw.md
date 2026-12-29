# EE\_REDRAW

在 EmEditor 中允许或禁止重绘变更。你能明确地发送该消息或用
[Editor\_Redraw](../macro/editor_redraw) 内联函数。

```cpp
EE_REDRAW
wParam = (WPARAM)bRedraw;
lParam = (LPARAM)0;
```

## 参数

`bRedraw`

指定重绘状态。如果该参数是 TRUE，内容会在发生变更之后被重绘。如果该参数是 FALSE，内容将不能在发生变更之后被重绘。如果没有停止重绘，指定 TRUE 不会执行任何操作。调用次数不会累计：一次使用 TRUE 的调用会结束之前所有使用 FALSE 的调用。

## 返回值

不使用返回值。
