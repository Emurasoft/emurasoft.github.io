# Editor\_SetCell

在指定的儲存格中設定文字。您能用該內嵌函式或明確地發送
[EE\_SET\_CELL](../message/ee_set_cell) 消息。

```cpp
HRESULT Editor_SetCell( HWND hwnd, GET_CELL_INFO* pCellInfo, LPCWSTR szString );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pCellInfo`

指標指向 [GET\_CELL\_INFO](../structure/get_cell_info) 結構。

`szString`

指定要設定的字串。

## 返回值

如果成功，返回值為零或正數值，如果失敗，返回負數值。
