# EE\_CONVERT\_EX

转换字符。你能明确地发送该消息或用 [Editor\_Convert](../macro/editor_convert) 内联函数。

```cpp
EE_CONVERT_EX
wParam = (WPARAM) (CONVERT_INFO*)pInfo;
lParam = 0;
```

## 参数

`pInfo`

指定指针指向 [CONVERT\_INFO](../structure/convert_info) 结构。

## 返回值

如果消息成功，返回值为 S\_OK；如果没有任何更改，返回值为 S\_FALSE。否则，返回值为表示错误的 HRESULT 值。如果 `pInfo` 为 NULL 或其 `cbSize` 成员无效，返回值为 E\_INVALIDARG。如果文档是只读的，或者没有选择任何内容并且未指定 FLAG\_CONVERT\_SELECT\_ALL，返回值为 E\_FAIL。如果没有选择任何内容，FLAG\_INDENT 和 FLAG\_UNINDENT 会转换当前行。

## 版本

支持 EmEditor Professional v22.1 或之后的版本。
