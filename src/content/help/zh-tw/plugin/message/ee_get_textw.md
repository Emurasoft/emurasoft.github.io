# EE_GET_TEXTW

檢索文件文字。如果文件包含超過 `0x7fffffff` 個 UTF-16 程式碼單元，文字會被截斷為該長度。在快速檢視模式中，不會檢索這樣的文件，傳回值為 0。您可以明確傳送此訊息，或使用 [Editor\_GetTextW](../macro/editor_gettextw) 內嵌函式。

```cpp
EE_GET_TEXTW
wParam = (WPARAM) (UINT_PTR) nBufferSize;
lParam = (LPARAM) (LPWSTR) szBuffer;
```

## 參數

`nBufferSize`

緩衝區的容量，以 `WCHAR` 元素數表示，包含終止的空字元（null）所需的空間。

`szBuffer`

指向接收文件文字之緩衝區的指標。

## 傳回值

如果 `nBufferSize` 為 0，傳回所需的緩衝區大小，以 `WCHAR` 元素數表示，包含終止的空字元。如果文件包含超過 `0x7fffffff` 個 UTF-16 程式碼單元，傳回值為 `0x80000000` (在快速檢視模式中為 0)。

如果 `nBufferSize` 不為 0，傳回複製到緩衝區的 `WCHAR` 元素數。此數字包含終止的空字元，但在快速檢視中不包含。複製的文字一律以空字元結尾，因此請使用 `wcslen()` 取得其長度。如果緩衝區太小，文字會被截斷。在 26.5.3 和更早的版本中，除了快速檢視模式以外，此時返回值為 0，且文字不完整。

若發生錯誤，或文件正在開啟或儲存，或正在執行 CSV 驗證，則傳回 0。

## 支援版本

支援 EmEditor Professional v26.2.7 或之後的版本。
