# REG\_SET\_VALUE\_INFO

用於 [EE\_REG\_SET\_VALUE 訊息](../message/ee_reg_set_value)。

```cpp
typedef struct _REG_SET_VALUE_INFO {
	size_t cbSize;
	DWORD dwKey;
	LPCWSTR pszConfig;
	LPCWSTR pszValue;
	DWORD dwType;
	const BYTE* lpData;
	DWORD cbData;
	DWORD dwFlags;
} REG_SET_VALUE_INFO;
```

## 成員

`cbSize`

以位元組為單位的資料結構大小。把這個成員設為 sizeof( REG\_SET\_VALUE\_INFO )。

`dwKey`

用下列值之一指定一個機碼。EEREG\_CONFIG、EEREG\_EMEDITORPLUGIN 和 EEREG\_EMEDITORUSERS 需要 pszConfig 參數來指定機碼。

| 值 | 含義 |
| --- | --- |
| EEREG\_COMMON | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Common 或 eeCommon.ini\\\[Common\] |
| EEREG\_REGIST | HKEY\_CURRENT\_USER\\Software\\EmSoft\\Regist 或 eeCommon.ini\\\[Regist\] |
| EEREG\_LM\_COMMON | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\EmEditor v3\\Common 或 eeLM.ini\\\[Common\] |
| EEREG\_LM\_REGIST | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\Regist 或 eeLM.ini\\\[Regist\] |
| EEREG\_CONFIG | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Config\\(pszConfig) 或 eeConfig.ini\\\[(pszConfig)\] |
| EEREG\_EMEDITORPLUGIN | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorPlugIns\\(pszConfig) 或 eePlugins.ini\\\[(pszConfig)\] |
| EEREG\_EMEDITORUSERS | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorUsers\\(pszConfig) 或 eeUsers.ini\\\[(pszConfig)\] |

`pszConfig`

用一個額外的字串來指定鍵值當 EEREG\_CONFIG，EEREG\_EMEDITORPLUGIN，或 EEREG\_EMEDITORUSERS 被選取時。

`pszValue`

指定要被設定的值的名稱。如果該參數是 NULL 並且 dwType 參數是 REG\_SZ，dwKey 和 pszConfig 參數所指向的整個鍵值包括這個鍵值內的所有項目都會被刪除。

`dwType`

用下列值之一來指定 lpData 參數指向的資料類型。

| 值 | 含義 |
| --- | --- |
| REG\_BINARY | 任何形式的二進位資料。 |
| REG\_DWORD | 一個 32 位元的數字。 |
| REG\_QWORD | 一個 64 位元的數字。 |
| REG\_SZ | 一個以 null 結尾的 Unicode 字串。 |

`lpData`

被儲存的資料。對於 REG\_SZ 類型，字串必須是以 null 結尾。如果該參數是 NULL，由 pszValue 指定的值會被移除。在這種情況下，即使該值是其他類型，也請將 dwType 指定為 REG\_SZ，將 cbData 指定為 0。

`cbData`

由 lpData 參數指向的以位元組為單位的資訊大小。如果該資料是 REG\_SZ 類型，cbData 必須得包括終止空字元的大小。

`dwFlags`

這個參數可以是 EE\_REG\_VARIABLE\_SIZE 如果二進位資料是一個可變的大小。否則的話，它必須是零。

## 支援版本

支援 EmEditor 7.00 或之後的版本。
