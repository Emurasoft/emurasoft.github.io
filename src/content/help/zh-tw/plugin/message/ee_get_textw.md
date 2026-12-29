# EE_GET_TEXTW

檢索文件文字。如果文件包含超過 `0x7fffffff` 個 UTF-16 碼元，文字會被截斷為該長度。您可以明確傳送此訊息，或使用 [Editor_GetTextW](../macro/editor_gettextw) 內嵌函式。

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

如果 `nBufferSize` 為 0，傳回所需的緩衝區大小，以 `WCHAR` 元素數表示，包含終止的空字元。如果文件包含超過 `0x7fffffff` 個 UTF-16 碼元，傳回值為 `0x80000000`。

如果 `nBufferSize` 不為 0，傳回複製到緩衝區的 `WCHAR` 元素數。此數字包含終止的空字元，但在快速檢視中不包含。複製的文字一律以空字元結尾，因此請使用 `wcslen()` 取得其長度。

若發生錯誤，或文件正在開啟或儲存，或正在執行 CSV 驗證，則傳回 0。
