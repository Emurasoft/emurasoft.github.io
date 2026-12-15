# EE\_GET\_SEL\_TEXTA

檢索被選取的 ANSI 文字。您能明確地發送該消息或用 [Editor\_GetSelTextA](../macro/editor_getseltexta) 內嵌函式。

```cpp
EE_GET_SEL_TEXTA
wParam = (WPARAM) (UINT_PTR) nBufferSize;
lParam = (LPARAM) (LPSTR) szBuffer;
```

## 參數

`nBufferSize`

以位元組數指定要複製到緩衝區的最大大小，包括空字元。

`szBuffer`

指標指向會接收文字的緩衝區。

## 返回值

如果 `nBufferSize` 為零，返回值是接收文字所需的緩衝區大小 (位元組數)。如果 `nBufferSize` 為非零，不使用返回值。
