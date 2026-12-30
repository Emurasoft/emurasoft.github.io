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

返回值是接收文字所需的緩衝區大小，以字元為單位，包括終止空字元。如果 `nBufferSize` 小於此大小，緩衝區不會接收整個單字，而且可能為空。在 26.5.3 和更早的版本中，如果在快速檢視模式中選取了文字，則檢索的是選取的文字，而不是單字。

## 支援版本

支援 EmEditor 10.00 或之後的版本。
