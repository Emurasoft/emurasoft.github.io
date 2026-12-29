# EE\_GET\_ACTIVE\_STRING

检索鼠标指针处的活动字符串（例如 URL 或邮件地址）。如果没有活动字符串，或者处于快速查看模式，则字符串为空。你能明确地发送该消息或用 [Editor\_GetActiveString](../macro/editor_getactivestring) 内联函数。

```cpp
EE_GET_ACTIVE_STRING
wParam = (WPARAM) 0;
lParam = (LPARAM) (ACTIVE_STRING_INFO*) pInfo;
```

## 参数

`pInfo`

指针指向 [ACTIVE\_STRING\_INFO](../structure/active_string_info) 结构。

## 返回值

返回要检索包含终止 NULL 字符的活动字符串所需的缓冲区字符数。

## 版本

支持 EmEditor Professional Version 16.9 或之后的版本。
