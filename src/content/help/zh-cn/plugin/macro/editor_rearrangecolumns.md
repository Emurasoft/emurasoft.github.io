# Editor\_RearrangeColumns

重排 CSV 列。你能直接用该内联函数或明确地发送 [EE\_REARRANGE\_COLUMNS](../message/ee_rearrange_columns) 消息。

```cpp
HRESULT Editor_RearrangeColumns( HWND hwnd, UINT nColumnArraySize, const int* piColumn );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nColumnArraySize`

指定在 `piColumn` 参数中指定的列数。

`piColumn`

指定一个整数数组，指示要重新排列的列的顺序。例如，"0, 2, 4" 表示结果将包括原始 CSV 文档的第一列、第三列和第五列。

## 返回值

返回 HRESULT 值。0 或正值表示成功，负值表示失败。

## 版本

支持 EmEditor Professional v22.1 或之后的版本。
