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
| MACRO\_SYNC\_ONLY | マクロを同期実行します。Version 22.2 以上で利用できます。 |

`nDefMacroLang`

次の値のいずれかを指定します。

| 値 | 説明 |
| --- | --- |
| MACRO\_LANG\_JSCRIPT | マクロは JScript です。 |
| MACRO\_LANG\_V8 | マクロは V8 です。Version 22.1 以上で利用できます。 |
| MACRO\_LANG\_VBSCRIPT | マクロは VBScript です。 |
| MACRO\_LANG\_UNKNOWN | マクロ言語は不明です。 |

`pszMacroFile`

起動したいマクロ ファイルのパスと名前を指定します。

`pszText`

起動したいマクロのテキスト (メモリ上の文字列) を指定します。

`pptOrgPos`

マクロが `Interface` オブジェクトの `x` プロパティと `y` プロパティで読み取る位置を、0 を基底として指定します。マクロが取得する値は 1 を基底とします。必要がない場合は NULL を指定します。

`pptCodePos`

文書の中でのマクロのテキストの位置を、0 を基底として指定します。EmEditor は、この位置をエラーの位置に加えます。テキストが文書の一部でない場合は NULL を指定します。

`pptErrorPos`

戻り値が S\_EDIT\_TEMP の場合、エラーの 0 を基底とする位置を受け取ります。それ以外の場合、両方のメンバーが -1 に設定されます。このパラメーターは NULL にすることができます。

`phstrResult`

マクロが返す出力文字列へのハンドルを受け取ります。この関数を呼び出す前に、変数を NULL に初期化してください。呼び出し側は、GlobalFree 関数を使ってこのハンドルを解放する必要があります。

## 戻り値

戻り値は下記のいずれかになります。

| 値 | 説明 |
| --- | --- |
| S\_OK | マクロが実行されました。マクロでエラーが発生した場合も、EmEditor がエラーをダイアログ ボックスに表示し、戻り値は S\_OK になります。 |
| S\_ASYNC | マクロは開始されましたが、まだ終了していません。この値は、MACRO\_SYNC\_ONLY を指定しない場合のみ返されます。 |
| S\_EDIT\_TEMP | マクロ エラーが発生し、ユーザーがダイアログ ボックスの \[編集\] をクリックしましたが、ソース コードがテキスト ファイルではありません。呼び出し側は、pptErrorPos パラメーターが提供する情報を参照し、カーソル位置を設定してソース ファイルを開いてください。 |
| E\_FAIL またはその他の負の値 | マクロを実行できませんでした。 |

マクロを実行できなかったかどうかを調べるには、FAILED( hr ) を使用してください。MACRO\_SYNC\_ONLY を指定しない場合、マクロが終了する前に関数から戻ることがあります。その場合、戻り値は S\_ASYNC になることがあり、エラーの位置と出力文字列は返されません。

## 例

次の例では、文書の行を並べ替える V8 マクロを実行します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR pszMacro =
		L"document.selection.SelectAll();\r\n"
		L"const lines = document.selection.Text.split( /\\r\\n|\\r|\\n/ );\r\n"
		L"const last = lines[lines.length - 1] === \"\" ? lines.pop() : null;\r\n"   // 文字列は改行で終わる
		L"lines.sort();\r\n"
		L"if( last !== null )  lines.push( last );\r\n"
		L"document.selection.Text = lines.join( \"\\r\\n\" );\r\n";
	Editor_RunMacro( hwndView, RUN_TEXT | MACRO_SYNC_ONLY, MACRO_LANG_V8, NULL, pszMacro, NULL, NULL, NULL, NULL );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 9.00 以上で利用できます。
