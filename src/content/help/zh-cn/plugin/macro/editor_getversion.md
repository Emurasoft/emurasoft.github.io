# Editor\_GetVersion

返回版本号。你能直接用该内联函数或明确地发送 [EE\_GET\_VERSION](../message/ee_get_version)
消息。

```cpp
UINT Editor_GetVersion( HWND hwnd );
UINT Editor_GetVersionEx( HWND hwnd, UINT* pnProductType );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pnProductType`

指定一个指针指向无符号整数值。这个消息返回下列值之一。

| 值 | 含义 |
| --- | --- |
| VERSION\_PRO | EmEditor Professional |
| VERSION\_FREE | EmEditor Free |

## 返回值

返回按 主版本 × 10000 + 次版本 × 1000 + 修订号 计算的版本号。例如，如果版本号是25.1.907，返回值将是251907。

## 示例

下面的示例显示 EmEditor 的版本，并检查其是否为 26.5 或更高版本。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT nVersion = Editor_GetVersion( hwndView );   // 版本 26.5.3 为 265003
	WCHAR sz[80];
	swprintf_s( sz, L"%u: %s", nVersion, nVersion >= 265000 ? L"supported" : L"not supported" );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
