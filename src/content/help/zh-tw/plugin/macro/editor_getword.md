# Editor\_GetWord

檢索游標位置處的一個單字。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_WORD](../message/ee_get_word) 訊息。

```cpp
UINT_PTR Editor_GetWord( HWND hwnd, UINT_PTR nBufferSize, LPWSTR szBuffer );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nBufferSize`

用字元數指定複製到緩衝區的最大字元數，包括空字元。

`szBuffer`

指標至會接收文字的緩衝區。

## 返回值

如果 `nBufferSize` 是零，返回值是能接收文字的緩衝區的必需的大小字元數。如果 `nBufferSize` 不是零，不使用返回值。

## 支援版本

支援 EmEditor 10.00 或之後的版本。
