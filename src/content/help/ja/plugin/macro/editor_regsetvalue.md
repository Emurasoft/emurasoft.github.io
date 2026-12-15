# Editor\_RegSetValue

EmEditor の設定に応じて、レジストリまたは INI ファイルに、値を設定します。このインライン関数を使うか、または
[EE\_REG\_SET\_VALUE メッセージ](../message/ee_reg_set_value) を直接送ることができます。

```cpp
LONG Editor_RegSetValue( HWND hwnd, DWORD dwKey, LPCWSTR pszConfig, LPCWSTR pszValue, DWORD dwType, const BYTE* lpData, DWORD cbData, DWORD dwFlags );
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

設定する値の名前を指定します。このパラメーターが NULL で dwType パラメーターが REG\_SZ なら、dwKey パラメーターと pszConfig パラメーターで指定されたすべてのエントリを含むキーは削除されます。

`dwType`

以下の値のいずれかを選択し、lpData パラメーターのデータの種類を指定します。

| 値 | 説明 |
| --- | --- |
| REG\_BINARY | 様々なフォームのバイナリ データ |
| REG\_DWORD | 32 ビット数 |
| REG\_SZ | ヌル文字で終了する Unicode 文字列 |

`lpData`

保存するデータを指定します。REG\_SZ の種類では、ヌル文字で終了する必要があります。このパラメーターが NULL の場合、pszValue パラメーターで示された値は削除されます。

`cbData`

lpData パラメーターで示された情報のサイズをバイト数で指定します。データが REG\_SZ の種類の場合、cbData は終端ヌル文字を含めたサイズを指定する必要があります。

`dwFlags`

バイナリ データが可変サイズの場合、このパラメーターには EE\_REG\_VARIABLE\_SIZE を指定します。それ以外の場合、0 を指定する必要があります。

## 戻り値

成功すると ERROR\_SUCCESS を返します。失敗すると Winerror.h で定義された 0 でないエラー コードになります。

## バージョン

EmEditor Version 7.00 以上で利用できます。
