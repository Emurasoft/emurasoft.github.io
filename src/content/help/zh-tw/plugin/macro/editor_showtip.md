# Editor\_ShowTip

顯示或隱藏工具提示。您能直接用該內嵌函式或明確地發送 [EE\_SHOW\_TIP](../message/ee_show_tip) 消息。

```cpp
void Editor_ShowTip( HWND hwnd, TIP_INFO* pTipInfo );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pTipInfo`

指標指向 [TIP\_INFO](../structure/tip_info) 結構。

## 返回值

不使用返回值。

## 支援版本

支援 EmEditor 16.9 或之後的版本。
