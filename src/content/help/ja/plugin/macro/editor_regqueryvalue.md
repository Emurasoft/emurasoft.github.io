# Editor\_RegQueryValue

EmEditor の設定に応じて、レジストリまたは INI ファイルから、指定する値を取得します。このインライン関数を使うか、または
[EE\_REG\_QUERY\_VALUE メッセージ](../message/ee_reg_query_value) を直接送ることができます。

```cpp
LONG Editor_RegQueryValue( HWND hwnd, DWORD dwKey, LPCWSTR pszConfig, LPCWSTR pszValue, DWORD dwType, BYTE* lpData, DWORD* lpcbData, DWORD dwFlags );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`dwKey`

以下の値のいずれかを指定して、キーを指定します。EEREG\_CONFIG、EEREG\_EMEDITORPLUGIN および EEREG\_EMEDITORUSERS には pszConfig パラメーターが必要です。

| 値 | 説明 |
| --- | --- |
| EEREG\_COMMON | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Common または eeCommon.ini\\\[Common\] |
| EEREG\_REGIST | HKEY\_CURRENT\_USER\\Software\\EmSoft\\Regist または eeCommon.ini\\\[Regist\] |
| EEREG\_LM\_COMMON | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\EmEditor v3\\Common または eeLM.ini\\\[Common\] |
| EEREG\_LM\_REGIST | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\Regist または eeLM.ini\\\[Regist\] |
| EEREG\_CONFIG | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Config\\(pszConfig) または eeConfig.ini\\\[(pszConfig)\] |
| EEREG\_EMEDITORPLUGIN | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorPlugIns\\(pszConfig) または eePlugins.ini\\\[(pszConfig)\] |
| EEREG\_EMEDITORUSERS | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorUsers\\(pszConfig) または eeUsers.ini\\\[(pszConfig)\] |

`pszConfig`

EEREG\_CONFIG、EEREG\_EMEDITORPLUGIN または EEREG\_EMEDITORUSERS が選択されたとき、キーを指定するための追加の文字列を指定します。

`pszValue`

取得する値の名前を指定します。

`dwType`

以下の値のいずれかを選択し、lpData パラメーターのデータの種類を指定します。

| 値 | 説明 |
| --- | --- |
| REG\_BINARY | 任意の形式のバイナリ データ |
| REG\_DWORD | 32 ビット数 |
| REG\_QWORD | 64 ビット数 |
| REG\_SZ | ヌル文字で終了する Unicode 文字列 |

`lpData`

値のデータを受け取るバッファーへのポインターです。このパラメーターは、データが REG\_BINARY の種類で、EE\_REG\_VARIABLE\_SIZE を指定して保存された場合のみ、NULL にすることができます。その場合、lpcbData の変数にデータのサイズが格納されます。

`lpcbData`

lpData パラメーターで指定されたバッファーのサイズをバイト数で指定する変数へのポインターです。設定がレジストリにある場合、関数から戻ると、この変数には lpData にコピーされたデータのサイズが格納されます。設定が INI ファイルにある場合、この変数は変更されません。また、REG\_BINARY の場合は、保存されているデータのサイズと正確に一致している必要があります。INI ファイルの REG\_SZ の場合、バッファーに収まらないテキストは途中で切り捨てられますが、戻り値は ERROR\_SUCCESS です。

`dwFlags`

0 または次の値を指定します。

| 値 | 説明 |
| --- | --- |
| REG\_QUERY\_DEFAULT | 現在の値の代わりに既定値を取得します。これは `dwKey` が EEREG\_COMMON で、かつ `dwType` が REG\_DWORD の場合のみサポートされます。Version 25.1.3 以上で利用できます。 |

## 戻り値

成功すると ERROR\_SUCCESS を返します。失敗すると Winerror.h で定義された 0 でないエラー コードを返します。

## 例

次の例では、プラグインが実行された回数を数えます。回数は、EmEditor を閉じても保持されます。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPlugin[MAX_PATH];
	if( !GetModuleFile( szPlugin ) )  return;

	DWORD dwCount = 0;
	DWORD cb = sizeof( dwCount );
	if( Editor_RegQueryValue( hwndView, EEREG_EMEDITORPLUGIN, szPlugin, L"Count", REG_DWORD, (BYTE*)&dwCount, &cb, 0 ) != ERROR_SUCCESS ){
		dwCount = 0;   // 値がまだ存在しない
	}
	dwCount++;
	Editor_RegSetValue( hwndView, EEREG_EMEDITORPLUGIN, szPlugin, L"Count", REG_DWORD, (const BYTE*)&dwCount, sizeof( dwCount ), 0 );

	WCHAR sz[80];
	swprintf_s( sz, L"This plug-in was run %u times.", dwCount );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Version 7.00 以上で利用できます。
