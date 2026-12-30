# Editor\_RegSetValue

根据 EmEditor 的设定，设一个值到注册表或一个 INI 文件中。你能直接用该内联函数或明确地发送 [EE\_REG\_SET\_VALUE](../message/ee_reg_set_value) 消息。

```cpp
LONG Editor_RegSetValue( HWND hwnd, DWORD dwKey, LPCWSTR pszConfig, LPCWSTR pszValue, DWORD dwType, const BYTE* lpData, DWORD cbData, DWORD dwFlags );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`dwKey`

用下列值之一来指定一个键。EEREG\_CONFIG、EEREG\_EMEDITORPLUGIN 和 EEREG\_EMEDITORUSERS 需要 pszConfig 参数来指定键。

| 值 | 含义 |
| --- | --- |
| EEREG\_COMMON | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Common 或 eeCommon.ini\\\[Common\] |
| EEREG\_REGIST | HKEY\_CURRENT\_USER\\Software\\EmSoft\\Regist 或 eeCommon.ini\\\[Regist\] |
| EEREG\_LM\_COMMON | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\EmEditor v3\\Common 或 eeLM.ini\\\[Common\] |
| EEREG\_LM\_REGIST | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\Regist 或 eeLM.ini\\\[Regist\] |
| EEREG\_CONFIG | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Config\\(pszConfig) 或 eeConfig.ini\\\[(pszConfig)\] |
| EEREG\_EMEDITORPLUGIN | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorPlugIns\\(pszConfig) 或 eePlugins.ini\\\[(pszConfig)\] |
| EEREG\_EMEDITORUSERS | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorUsers\\(pszConfig) 或 eeUsers.ini\\\[(pszConfig)\] |

`pszConfig`

选择 EEREG\_CONFIG、EEREG\_EMEDITORPLUGIN 或 EEREG\_EMEDITORUSERS 时，用一个额外的字符串来指定键。

`pszValue`

指定要被设置的值的名称。如果该参数是 NULL 并且 dwType 参数是 REG\_SZ，dwKey 和 pszConfig 参数所指向的整个键，包括这个键内的所有条目，都会被删除。

`dwType`

用下列值之一来指定 lpData 参数指向的数据类型。

| 值 | 含义 |
| --- | --- |
| REG\_BINARY | 任何形式的二进制数据。 |
| REG\_DWORD | 一个 32 位数字。 |
| REG\_QWORD | 一个 64 位数字。 |
| REG\_SZ | 一个以 null 结尾的 Unicode 字符串。 |

`lpData`

被储存的数据。对于 REG\_SZ 类型，字符串必须是以 null 结尾。如果该参数是 NULL，由 pszValue 指定的值会被移除。此时，即使该值是其他类型，也请将 dwType 指定为 REG\_SZ，将 cbData 指定为 0。

`cbData`

由 lpData 参数指向的以字节为单位的信息大小。如果该数据是 REG\_SZ 类型，cbData 必须得包括终止空字符的大小。

`dwFlags`

如果二进制数据的大小可变，这个参数可以是 EE\_REG\_VARIABLE\_SIZE。否则的话，它必须是零。

## 返回值

如果消息成功，返回值是 ERROR\_SUCCESS。

如果消息不成功，返回值是一个在 Winerror.h 中被定义的非零错误代码。

## 示例

下面的示例将字符串保存到 EmEditor 的设置中。框架函数 `GetModuleFile()` 返回插件的名称，用于将该插件的设置与其他插件的设置区分开来。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPlugin[MAX_PATH];
	if( !GetModuleFile( szPlugin ) )  return;
	LPCWSTR pszValue = L"Hello";
	Editor_RegSetValue( hwndView, EEREG_EMEDITORPLUGIN, szPlugin, L"Greeting", REG_SZ, (const BYTE*)pszValue, (DWORD)( wcslen( pszValue ) + 1 ) * sizeof( WCHAR ), 0 );

	WCHAR sz[80] = { 0 };
	DWORD cb = sizeof( sz );
	Editor_RegQueryValue( hwndView, EEREG_EMEDITORPLUGIN, szPlugin, L"Greeting", REG_SZ, (BYTE*)sz, &cb, 0 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 7.00 或之后的版本。
