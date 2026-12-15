# Editor\_GetConfigA

檢索所選取的組態名稱為 ANSI 字串。您能直接用該內嵌函式或明確地發送 [EE\_GET\_CONFIGA](../message/ee_get_configa) 消息。

```cpp
void Editor_GetConfigA( HWND hwnd, LPSTR szConfigName );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`szConfigName`

指定會接收組態名稱的一個緩衝區。緩衝區大小必須至少是 MAX\_CONFIG\_NAME 所標示的以位元組為單位的值。

## 返回值

不使用返回值。
