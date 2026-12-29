# Editor\_CustomBarClose

關閉自訂列。您能直接用該內嵌函式或明確地傳送 [EE\_CUSTOM\_BAR\_CLOSE](../message/ee_custom_bar_close) 訊息。

```cpp
BOOL Editor_CustomBarClose( HWND hwnd, UINT nCustomBarID );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nCustomBarID`

指定要關閉的自訂列。這會是 Editor\_CustomBarOpen 內嵌函式的返回值。

## 返回值

如果訊息成功，返回值為 TRUE。如果該訊息不成功，返回值為 FALSE。

## 範例

如需範例，請參閱[自訂列 (教學)](../tutorial/custom_bar)。

## 支援版本

支援 EmEditor 6.00 或之後的版本。
