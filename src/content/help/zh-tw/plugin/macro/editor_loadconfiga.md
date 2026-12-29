# Editor\_LoadConfigA

重新載入由一個 ANSI 字串指定名稱的組態。您能直接用該內嵌函式或明確地傳送 [EE\_LOAD\_CONFIGA](../message/ee_load_configa) 訊息。

使用 `WriteProfileBinary` 變更組態的設定之後，請呼叫此函式或傳送此訊息。EmEditor 的所有視窗隨後都會使用新的設定。如需範例，請參閱[EmEditor 的設定 (教學)](../tutorial/editor_settings)。

```cpp
BOOL Editor_LoadConfigA( HWND hwnd, LPCSTR szConfigName );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`szConfigName`

指定要重新載入的組態名稱。

## 返回值

如果指定的組態存在，返回值為 TRUE。否則，返回值為 FALSE。
