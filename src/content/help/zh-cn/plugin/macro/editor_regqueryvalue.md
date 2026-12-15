# Editor\_RegQueryValue

根据 EmEditor 的设定，从注册表或一个 INI 文件中检索数据的特定值。你能直接用该内联函数或明确地发送 [EE\_REG\_QUERY\_VALUE](../message/ee_reg_query_value) 消息。

```cpp
LONG Editor_RegQueryValue( HWND hwnd, DWORD dwKey, LPCWSTR pszConfig, LPCWSTR pszValue, DWORD dwType, BYTE* lpData, DWORD* lpcbData, DWORD dwFlags );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`dwKey`

用下列值之一来指定一个密钥。EEREG\_CONFIG、EEREG\_EMEDITORPLUGIN 和 EEREG\_EMEDITORUSERS 需要 pszConfig 参数来指定密钥。

| 值 | 含义 |
| --- | --- |
| EEREG\_COMMON | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Common or eeCommon.ini\\\[Common\] |
| EEREG\_REGIST | HKEY\_CURRENT\_USER\\Software\\EmSoft\\Regist or eeCommon.ini\\\[Regist\] |
| EEREG\_LM\_COMMON | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\EmEditor v3\\Common or eeLM.ini\\\[Common\] |
| EEREG\_LM\_REGIST | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\Regist or eeLM.ini\\\[Regist\] |
| EEREG\_CONFIG | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Config\\(pszConfig) or eeConfig.ini\\\[(pszConfig)\] |
| EEREG\_EMEDITORPLUGIN | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorPlugIns\\(pszConfig) or eePlugins.ini\\\[(pszConfig)\] |
| EEREG\_EMEDITORUSERS | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorUsers\\(pszConfig) or eeUsers.ini\\\[(pszConfig)\] |

`pszConfig`

用一个额外的字符串来指定密钥当 EEREG\_CONFIG，EEREG\_EMEDITORPLUGIN，或 EEREG\_EMEDITORUSERS 被选取时。

`pszValue`

指定要检索的值的名称。

`dwType`

按 lpData 参数用下列值之一来指定被指向的数据类型。

| 值 | 含义 |
| --- | --- |
| REG\_BINARY | 任何形式的二进制数据。 |
| REG\_DWORD | 一个 32 位数字。 |
| REG\_SZ | 一个以 null 结尾的 Unicode 字符串。 |

`lpData`

一个指针指向接收指定值的数据的缓冲区。只有当数据是 REG\_BINARY 时，这个参数可以是 NULL。

`lpcbData`

一个指针指向一个变量，这个变量以字节为单位表示由 lpData 参数指定的缓冲区的大小。当函数返回时，这个变量包含被复制到 lpData 上的数据大小。

`dwFlags`

指定 0 或下列值。

| 值 | 含义 |
| --- | --- |
| REG\_QUERY\_DEFAULT | 检索默认值而不是当前值。仅当 `dwKey` 是 EEREG\_COMMON 并且 `dwType` 是 REG\_DWORD 时才支持。 |

## 返回值

如果消息成功，返回值是 ERROR\_SUCCESS。

如果消息不成功，返回值是一个在 Winerror.h 中被定义的非零的错误代码。

## 支持版本

支持 EmEditor 7.00 或之后的版本。
