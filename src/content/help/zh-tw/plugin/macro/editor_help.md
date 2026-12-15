# Editor\_Help

顯示說明中的指定頁面。您能直接用該內嵌函式或明確地發送 [EE\_HELP](../message/ee_help)
消息。

```cpp
void Editor_Help( HWND hwnd, LPCWSTR szPageURL );
```

## 參數

`hwnd`

指定 EmEditor 視圖或框架的視窗控制代碼。

`szPageURL`

指定要顯示的說明頁面的 URL。

## 返回值

不使用返回值。

## 支持版本

支持 EmEditor 7.00 或之後的版本。
