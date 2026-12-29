# EE\_GET\_SEL\_TEXTW

檢索被選取的 Unicode 文字。您能明確地傳送該訊息或用 [Editor\_GetSelTextW](../macro/editor_getseltextw) 內嵌函式。

```cpp
EE_GET_SEL_TEXTW
wParam = (WPARAM) (UINT_PTR) nBufferSize;
lParam = (LPARAM) (LPWSTR) szBuffer;
```

## 參數

`nBufferSize`

以字元數指定要複製到緩衝區的最大大小，包括空字元。

`szBuffer`

指標指向會接收文字的緩衝區。緩衝區必須足以容納全部文字。否則，文字會不完整。

## 返回值

如果 `nBufferSize` 為零，返回值是接收文字所需的緩衝區大小 (字元數)。如果 `nBufferSize` 為非零，不使用返回值。必需的大小可能會大於實際需要的大小，例如換行字元僅為 LF 時。若要檢索文字的長度，請使用 [Editor\_GetSelLength](../macro/editor_getsellength)，或在檢索文字後使用 `wcslen`。如果沒有選取任何內容，必需的大小為 1。在快速檢視模式中，如果選取超過 67,108,864 個字元，返回值為 0。

如果有多重選取，所有選取範圍的文字會連接在一起。如果勾選了 [**複製多個選取範圍時總是插入換行** 核取方塊](../../dlg/customize/edit/index)，每個選取範圍的文字之後都會加上換行字元。
