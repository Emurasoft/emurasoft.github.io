# Editor\_Unpivot

通过平展 CSV 数据将列转换为行。你能直接用该内联函数或明确地发送 [EE\_UNPIVOT](../message/ee_unpivot) 消息。

```cpp
HRESULT Editor_Unpivot( HWND hwnd, LPCWSTR pszSelect, LPCWSTR pszAttrLabel, LPCWSTR pszValueLabel, int nFooter );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pszSelect`

指定用于选择要逆透视的列的字符串。例如，"2-5", "3-", "1,3,5"。此字段不能为空。

`pszAttrLabel`

指定要创建的属性列的标题标签。

`pszValueLabel`

指定要创建的值列的标题标签。

`nFooter`

指定页脚中的行数。页脚行不会被转换。

## 返回值

如果失败，返回值为负值。

## 支持版本

支持 EmEditor Professional 21.4 或之后的版本。
