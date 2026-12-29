# Editor\_GetSelTextA

檢索被選取的 ANSI 文字。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_SEL\_TEXTA](../message/ee_get_sel_texta) 訊息。

```cpp
UINT_PTR Editor_GetSelTextA( HWND hwnd, UINT_PTR nBufferSize, LPSTR szBuffer );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nBufferSize`

以位元組為單位指定最大的字元數來複製到緩衝區，包括空字元。

`szBuffer`

指標指向會接收文字的緩衝區。文字會使用文件編碼對應的 ANSI 代碼頁進行轉換，如果編碼是 Unicode (包括 UTF-8)，則使用系統 ANSI 代碼頁。不在代碼頁中的字元會遺失。若要檢索所有字元，請使用 Unicode 版本。

## 返回值

如果 `nBufferSize` 為零，那麼以位元組為單位的返回值是一個會接收文字的緩衝區的必需大小。如果 `nBufferSize` 為非零，不使用返回值。

如果沒有選取任何內容，所需的大小為 0。緩衝區必須足以容納全部文字。否則，緩衝區可能會接收空字串。
