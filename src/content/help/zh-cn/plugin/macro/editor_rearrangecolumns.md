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

返回值是 HRESULT。如果消息成功，则返回值为 S\_OK（零）。如果消息失败，则返回值为错误值。在快速查看模式下，除非启用了编辑，否则返回值为 E\_NOTIMPL。如果某一行缺少任何一个指定的列，则消息失败。在 Version 26.5.3 及更早的版本中，消息失败时，该行之前的行已经重新排列；如果使用了筛选，隐藏的行也会被更改。

## 示例

下面的示例按此顺序保留 CSV 文档的第三列、第一列和第二列。列号从 0 开始。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int aColumns[] = { 2, 0, 1 };
	Editor_RearrangeColumns( hwndView, _countof( aColumns ), aColumns );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor Professional v22.1 或之后的版本。
