# Editor\_DocGetModified

檢索指定文件的文字的修改狀態。您能直接用該內嵌函式或明確地發送 [EE\_GET\_MODIFIED](../message/ee_get_modified) 消息。

```cpp
BOOL Editor_DocGetModified( HWND hwnd, int iDoc );
BOOL Editor_DocGetModified( HWND hwnd, HEEDOC hDoc );
```

只有在包含 plugin.h 之前定義了 `EE_STRICT` 時，帶有 `hDoc` 的多載才可用。

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`iDoc`

指定目標文件的索引。如果指定值為 -1，目前的使用中的文件會被設為目標文件。

`hDoc`

指定目標文件的控制代碼。如果指定 NULL，則目前使用中的文件將成為目標。

## 返回值

如果文字被修改，返回值是 TRUE。如果文字沒有被修改，返回值是 FALSE。

## 支援版本

支援 EmEditor 5.00 或之後的版本。
