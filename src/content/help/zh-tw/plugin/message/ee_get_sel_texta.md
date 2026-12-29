# EE\_GET\_SEL\_TEXTA

檢索被選取的 ANSI 文字。您能明確地傳送該訊息或用 [Editor\_GetSelTextA](../macro/editor_getseltexta) 內嵌函式。

```cpp
EE_GET_SEL_TEXTA
wParam = (WPARAM) (UINT_PTR) nBufferSize;
lParam = (LPARAM) (LPSTR) szBuffer;
```

## 參數

`nBufferSize`

以位元組數指定要複製到緩衝區的最大大小，包括空字元。

`szBuffer`

指標指向會接收文字的緩衝區。文字會使用文件編碼對應的 ANSI 代碼頁進行轉換，如果編碼是 Unicode (包括 UTF-8)，則使用系統 ANSI 代碼頁。不在代碼頁中的字元會遺失。若要檢索所有字元，請使用 Unicode 版本。

## 返回值

如果 `nBufferSize` 為零，返回值是接收文字所需的緩衝區大小 (位元組數)。如果 `nBufferSize` 為非零，不使用返回值。

如果沒有選取任何內容，所需的大小為 0。緩衝區必須足以容納全部文字。否則，緩衝區可能會接收空字串。
