# Editor\_RunMacro

マクロを起動します。このインライン関数を使うか、または [EE\_RUN\_MACRO](../message/ee_run_macro) メッセージを直接送ることができます。

```cpp
HRESULT Editor_RunMacro( HWND hwnd, UINT nFlags, UINT nDefMacroLang, LPCWSTR pszMacroFile, LPCWSTR pszText, const POINT_PTR* pptOrgPos, const POINT_PTR* pptCodePos, POINT_PTR* pptErrorPos, HGLOBAL* phstrResult );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nFlags`

次の値のいずれかを指定します。MACRO\_SYNC\_ONLY と組み合わせることができます。

| 値 | 説明 |
| --- | --- |
| RUN\_FILE | pszMacroFile パラメーターは有効です。 |
| RUN\_TEXT | pszText パラメーターは有効です。 |
| MACRO\_SYNC\_ONLY | マクロを同期実行します。 |

`nDefMacroLang`

次の値のいずれかを指定します。

| 値 | 説明 |
| --- | --- |
| MACRO\_LANG\_JSCRIPT | マクロは JScript です。 |
| MACRO\_LANG\_V8 | マクロは V8 です。 |
| MACRO\_LANG\_VBSCRIPT | マクロは VBScript です。 |
| MACRO\_LANG\_UNKNOWN | マクロ言語は不明です。 |

`pszMacroFile`

起動したいマクロ ファイルのパスと名前を指定します。

`pszText`

起動したいメモリのマクロ テキストを指定します。

`pptOrgPos`

マクロの既定位置を指定します。

`pptCodePos`

マクロのコード位置を指定します。

`pptErrorPos`

マクロのエラー位置を受信します。

`phstrResult`

マクロが返す出力文字列へのハンドルを受け取ります。この関数を呼び出す前に、変数を NULL に初期化してください。呼び出し側は、GlobalFree 関数を使ってこのハンドルを解放する必要があります。

## 戻り値

戻り値は下記のいずれかになります。

| 値 | 説明 |
| --- | --- |
| S\_OK | 成功。 |
| S\_FALSE | 構文エラーが起こったようなマクロ エラーです。 |
| S\_EDIT\_TEMP | マクロ エラーが起こりました。しかし、ソース コードがテキスト ファイルではないため、編集するためにソース コードを開くことができませんでした。発信者は pptErrorPos パラメーターが提供している情報を参照し、カーソル位置の設定と同時にソース ファイルを開いてください。 |
| E\_FAIL | 致命的なエラーが起こりました。 |

## 例

次の例では、文書の行を並べ替える V8 マクロを実行します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR pszMacro =
		L"document.selection.SelectAll();\r\n"
		L"const lines = document.selection.Text.split( \"\\r\\n\" );\r\n"
		L"document.selection.Text = lines.sort().join( \"\\r\\n\" );\r\n";
	Editor_RunMacro( hwndView, RUN_TEXT | MACRO_SYNC_ONLY, MACRO_LANG_V8, NULL, pszMacro, NULL, NULL, NULL, NULL );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 9.00 以上で利用できます。
