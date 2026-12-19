# Editor\_GetTextW

檢索文件文字。如果文件包含超過 `0x7fffffff` 個 UTF-16 程式碼單元，文字會被截斷至該長度。您可以使用此內嵌函式，或是明確傳送 [EE\_GET\_TEXTW](../message/ee_get_textw) 消息。

```cpp
UINT_PTR Editor_GetTextW( HWND hwnd, UINT_PTR nBufferSize, LPWSTR szBuffer );
```

## 參數

`hwnd`

指定 EmEditor 的檢視或框架視窗控制代碼。

`nBufferSize`

緩衝區容量，以 `WCHAR` 元素為單位，包含結尾的空字元（null）所需空間。

`szBuffer`

指向接收文件文字之緩衝區的指標。

## 返回值

如果 `nBufferSize` 為 0，傳回所需的緩衝區大小，以 `WCHAR` 元素數表示，包含終止的空字元。如果文件包含超過 `0x7fffffff` 個 UTF-16 碼元，傳回值為 `0x80000000`。

如果 `nBufferSize` 不為 0，傳回複製到緩衝區的 `WCHAR` 元素數，不包含終止的空字元。

若發生錯誤，或文件正在開啟或儲存，或正在執行 CSV 驗證，則傳回 0。
