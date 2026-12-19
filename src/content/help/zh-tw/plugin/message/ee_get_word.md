# EE\_GET\_WORD

檢索游標位置處的一個單字。您能明確地傳送該訊息或用 [Editor\_GetWord](../macro/editor_getword) 內嵌函式。

```cpp
EE_GET_WORD
wParam = (WPARAM) (UINT) nBufferSize;
lParam = (LPARAM) (LPWSTR) szBuffer;
```

## 參數

`nBufferSize`

用字元數指定複製到緩衝區的最大字元數，包括空字元。

`szBuffer`

指標指向會接收文字的緩衝區。

## 返回值

如果 `nBufferSize` 是零，返回值是能接收文字的緩衝區的必需的大小字元數。如果 `nBufferSize` 不是零，不使用返回值。

## 支援版本

支援 EmEditor 10.00 或之後的版本。
