# Editor\_Unpivot

通过平展 CSV 数据将列转换为行。你能直接用该内联函数或明确地发送 [EE\_UNPIVOT](../message/ee_unpivot) 消息。

结果会替换文档的文本。如果标题已关闭，则第一行作为标题使用。如果正在应用筛选器，则不进行转换。

```cpp
HRESULT Editor_Unpivot( HWND hwnd, LPCWSTR pszSelect, LPCWSTR pszAttrLabel, LPCWSTR pszValueLabel, int nFooter );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pszSelect`

指定用于选择要逆透视的列的字符串。例如，"2-5", "3-", "1,3,5"。此字段不能为空。列号从 1 开始。也可以指定列的标题。

`pszAttrLabel`

指定要创建的属性列的标题标签。标签必须少于 MAX\_TOTAL\_LABEL (80) 个字符。

`pszValueLabel`

指定要创建的值列的标题标签。标签必须少于 MAX\_TOTAL\_LABEL (80) 个字符。

`nFooter`

指定页脚中的行数。页脚行不会被转换，并且会从文档中删除。

## 返回值

如果失败，则返回值为负值。

在 26.5.3 及更早的版本中，只要参数有效，即使转换本身失败，返回值也是 S\_OK。

在快速查看模式下，返回值为 E\_NOTIMPL。

## 示例

下面的示例将表格的第 2 列到第 4 列转换为包含 `Month` 列和 `Count` 列的行。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Unpivot( hwndView, L"2-4", L"Month", L"Count", 0 );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor Professional 21.4 或之后的版本。
