# EE\_GET\_COLOR

检索指定部分的文本、背景颜色以及样式。你能明确地发送该消息或用 [Editor\_GetColor](../macro/editor_getcolor) 内联函数。

```cpp
EE_GET_COLOR
wParam = 0;
lParam = (LPARAM) (GET_COLOR_INFO*) pGetColorInfo;
```

## 参数

`pGetColorInfo`

指针指向 [GET\_COLOR\_INFO](../structure/get_color_info) 结构。

## 返回值

如果成功，返回值是 TRUE；如果失败，返回值是 FALSE。

## 支持版本

支持 Version 14.4 以及之后的版本。
