# Editor\_ConvertCsv

转换当前文档的 CSV 格式。你能直接用该内联函数或明确地发送 [EE\_CONVERT\_CSV](../message/ee_convert_csv) 消息。

```cpp
HRESULT Editor_ConvertCsv( HWND hwnd, int iDestMode, UINT nFlags = 0, int nSepCount = 0, const int* pcxSepWidths = NULL );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`iDestMode`

指定要将当前文档转换为的 CSV 格式的索引。0 表示固定宽度的列格式（非 CSV）。1 表示 **自定义** 对话框的 **CSV 格式** 页面上定义的第一个格式（默认情况下是“逗号分隔”）。

`nFlags`

你能指定一个下列值的组合。

| 值 | 含义 |
| --- | --- |
| CSV\_HALF\_WIDTH | 假定所有字符为半角字符以提高速度。 |
| CSV\_DISCARD\_UNDO | 丢弃撤消信息以提高速度。 |
| CSV\_TRUNCATE\_UNFIT | 如果字符串长于列宽，则截断字符串。支持 Version 23.0 或之后的版本。 |
| CSV\_PROMPT\_INVALID | 如果检测到无效格式，则发出警告。支持 Version 23.0 或之后的版本。 |

`nSepCount`

如果当前文档是非 CSV 文档，并且要将当前固定列宽的文档转换为 CSV 文档，则此参数指定分隔符数，并且它必须与在 `pcxSepWidths` 参数中指定的数组大小相同。如果当前文档是 CSV 文档，则忽略此参数。

`pcxSepWidths`

如果 `nSepCount` 参数不是零，则指定表示分隔符之间的宽度的整数数组。

## 返回值

返回值是 HRESULT：如果消息成功，则为 S\_OK (0)；如果失败，则为错误值。

在快速查看模式下，返回值为 E\_NOTIMPL。

## 示例

下面的示例将 CSV 文档转换为制表符分隔值 (TSV)。在默认设置中，第一个格式为逗号分隔，第二个格式为制表符分隔。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_ConvertCsv( hwndView, 2 );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor Professional 19.8 或之后的版本。
