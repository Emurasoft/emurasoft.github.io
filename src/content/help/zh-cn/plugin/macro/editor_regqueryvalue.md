# Editor\_RegQueryValue

根据 EmEditor 的设定，从注册表或一个 INI 文件中检索指定值的数据。你能直接用该内联函数或明确地发送 [EE\_REG\_QUERY\_VALUE](../message/ee_reg_query_value) 消息。

```cpp
LONG Editor_RegQueryValue( HWND hwnd, DWORD dwKey, LPCWSTR pszConfig, LPCWSTR pszValue, DWORD dwType, BYTE* lpData, DWORD* lpcbData, DWORD dwFlags );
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

指定要检索的值的名称。

`dwType`

用下列值之一来指定 lpData 参数指向的数据类型。

| 值 | 含义 |
| --- | --- |
| REG\_BINARY | 任何形式的二进制数据。 |
| REG\_DWORD | 一个 32 位数字。 |
| REG\_QWORD | 一个 64 位数字。 |
| REG\_SZ | 一个以 null 结尾的 Unicode 字符串。 |

`lpData`

一个指针指向接收指定值的数据的缓冲区。只有当数据是 REG\_BINARY 类型，并且是用 EE\_REG\_VARIABLE\_SIZE 保存的，这个参数才可以是 NULL。此时，lpcbData 指向的变量会接收数据的大小。

`lpcbData`

一个指针指向一个变量，这个变量以字节为单位表示由 lpData 参数指定的缓冲区的大小。如果设置保存在注册表中，函数返回时，这个变量包含被复制到 lpData 上的数据大小。如果设置保存在 INI 文件中，这个变量不会更改；对于 REG\_BINARY，它必须与保存的数据大小完全相同。对于 INI 文件中的 REG\_SZ，缓冲区容纳不下的文本会被截断，但返回值仍为 ERROR\_SUCCESS。

`dwFlags`

指定 0 或下列值。

| 值 | 含义 |
| --- | --- |
| REG\_QUERY\_DEFAULT | 检索默认值而不是当前值。仅当 `dwKey` 是 EEREG\_COMMON 并且 `dwType` 是 REG\_DWORD 时才支持。支持 Version 25.1.3 或之后的版本。 |

## 返回值

如果消息成功，返回值是 ERROR\_SUCCESS。

如果消息不成功，返回值是一个在 Winerror.h 中被定义的非零的错误代码。

## 示例

下面的示例统计插件运行的次数。关闭 EmEditor 后，该次数仍会保留。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPlugin[MAX_PATH];
	if( !GetModuleFile( szPlugin ) )  return;

	DWORD dwCount = 0;
	DWORD cb = sizeof( dwCount );
	if( Editor_RegQueryValue( hwndView, EEREG_EMEDITORPLUGIN, szPlugin, L"Count", REG_DWORD, (BYTE*)&dwCount, &cb, 0 ) != ERROR_SUCCESS ){
		dwCount = 0;   // 该值尚不存在
	}
	dwCount++;
	Editor_RegSetValue( hwndView, EEREG_EMEDITORPLUGIN, szPlugin, L"Count", REG_DWORD, (const BYTE*)&dwCount, sizeof( dwCount ), 0 );

	WCHAR sz[80];
	swprintf_s( sz, L"This plug-in was run %u times.", dwCount );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 7.00 或之后的版本。
