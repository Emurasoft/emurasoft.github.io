# Editor\_SetOutlineLevel

為指定的邏輯行設置大綱級別。您能直接用該內嵌函式或明確地發送 [EE\_SET\_OUTLINE\_LEVEL](../message/ee_set_outline_level) 消息。

```cpp
int Editor_SetOutlineLevel( HWND hwnd, INT_PTR nLogicalLine, int nLevel );
```

## 參數

`hwnd`

指定 EmEditor 視圖或框架的視窗控制代碼。

`nLogicalLine`

指定邏輯行。

`nLevel`

指定一個大綱級別。

## 返回值

返回值是之前的指定邏輯行的大綱級別。如果發生錯誤，返回值是 -1。

## 支持版本

支持 EmEditor 6.00 或之後的版本。
