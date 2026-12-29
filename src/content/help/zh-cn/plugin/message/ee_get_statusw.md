# EE\_GET\_STATUSW

以 Unicode 字符串的形式检索上次显示在状态栏上的消息。不会检索 EmEditor 在打开文件后显示的文件大小和行数。你能明确地发送该消息或用 [Editor\_GetStatusW](../macro/editor_getstatusw) 内联函数。

```cpp
EE_GET_STATUSW
wParam = nBufSize;
lParam = (LPARAM) (LPWSTR) szStatus;
```

## 参数

`nBufSize`

用字符数指定缓冲区的大小，包括终止空字符。如果 `szStatus` 为空，你能指定 0。如果缓冲区大小不够， `szStatus` 不会检索任何字符串。

`szStatus`

指定要检索字符串的缓冲区。如果指定值为空 (NULL)，返回足以检索字符串的缓冲区大小。

## 返回值

返回检索字符串所需的缓冲区大小（字符数，包括终止空字符）。如果状态栏已隐藏，返回值为 0。
