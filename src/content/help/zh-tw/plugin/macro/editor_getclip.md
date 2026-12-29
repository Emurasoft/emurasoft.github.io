# Editor\_GetClip

在剪貼簿記錄中的指定位置處檢索文字。您能直接用該內嵌函式或明確地傳送 [EE\_CLIP\_HISTORY](../message/ee_clip_history)
訊息。

```cpp
UINT Editor_GetClip( HWND hwnd, LPWSTR pszBuf, UINT cchBuf, UINT iPos, UINT* pnFlags );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pszBuf`

指定接收文字的緩衝區。

`cchBuf`

用字元數指定緩衝區大小，包括終止空字元。如果此值為 0，則只會返回必需的大小，並且 `pszBuf` 可以是 NULL。如果緩衝區太小，無法容納剪貼簿記錄的項目，則不會複製文字。

`iPos`

指定剪貼簿記錄中的位置。如果指定 (UINT)-1，那麼實際的剪貼簿內容會被檢索而不是剪貼簿記錄中的內容。如果剪貼簿記錄為空，返回值是 -1。

`pnFlags`

指向一個變數的指標，該變數會被實際的剪貼簿格式填充。此指標不能為 NULL。該變數也會被作為輸入讀取，因此請在呼叫前將其初始化：指定 0，或指定 CI\_FLAG\_HTML 以檢索剪貼簿記錄中文字的 HTML 格式。

| 值 | 含義 |
| --- | --- |
| SEL\_TYPE\_CHAR | 剪貼簿格式是標準文字。 |
| SEL\_TYPE\_LINE | 剪貼簿格式是文字行。 |
| SEL\_TYPE\_BOX | 剪貼簿格式是文字的垂直選取範圍。 |
| SEL\_TYPE\_CELL | 剪貼簿格式是 CSV 文件的儲存格。 |

## 返回值

返回值是 pszBuf 緩衝區大小， 用包括終止空字元在內的需要接收文字的字元數表示。如果訊息不成功，返回值是 -1。

## 支援版本

支援 EmEditor 9.00 或之後的版本。
