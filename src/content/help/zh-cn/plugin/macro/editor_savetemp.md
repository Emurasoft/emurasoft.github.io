# Editor\_SaveTemp

保存临时文本。你能直接用该内联函数或明确地发送 [EE\_EDIT\_TEMP](../message/ee_edit_temp)
消息。

```cpp
UINT Editor_SaveTemp( HWND hwnd, UINT nEditID );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nEditID`

指定你想要保存的临时文本的 ID。

## 返回值

如果找到临时文本，返回值是该临时文本的 ID (`nEditID`)。否则，返回值是零。

## 支持版本

支持 EmEditor 9.00 或之后的版本。
