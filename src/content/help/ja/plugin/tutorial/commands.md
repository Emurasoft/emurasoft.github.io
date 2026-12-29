# コマンドとマクロを実行する (チュートリアル)

プラグインでは、EmEditor のすべてのコマンドと、すべてのマクロを実行できます。 {{win}}

## コマンドを実行する

次の例では、カーソルのある行を複製し、複製した行を大文字に変換します。コマンドの ID については、[コマンド ID の一覧](../cmdid/list)を参照してください。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_ExecCommand( hwndView, EEID_DUPLICATE_LINE );   // the cursor moves to the copy
	Editor_ExecCommand( hwndView, EEID_SELECT_LOGICAL_LINE );
	Editor_ExecCommand( hwndView, EEID_MAKE_UPPER );
}
```

すべてのコマンドの名前は `EEID_` で始まり、`plugin.h` で定義されています。

## コマンドを実行できるかどうかを調べる

次の例では、\[記号\] がオフの場合にオンにします。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	BOOL bChecked = FALSE;
	const BOOL bEnabled = Editor_QueryStatus( hwndView, EEID_VIEW_MARKS, &bChecked );
	if( bEnabled && !bChecked ){
		Editor_ExecCommand( hwndView, EEID_VIEW_MARKS );
	}
}
```

## マクロを実行する

処理の一部をマクロで実行できる場合は、プラグインからそのマクロを実行できます。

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

## 別のプラグインを実行する

次の例では、単語数プラグインを実行します。プラグインが見つからない場合は、メッセージを表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const HRESULT hr = Editor_ExecPlugin( hwndView, L"WordCount.dll", PLUGIN_FLAG_EXEC_COMMAND, 0, 0, NULL );
	if( hr == E_CANNOT_FIND_PLUGIN ){
		MessageBoxW( hwndView, L"The plug-in is not found.", L"My Plug-in", MB_OK );
	}
}
```

## 関連項目

- [プラグインとマクロの使い分け](../plugin_or_macro)
- [Editor\_OutputProcess](../macro/editor_outputprocess)
- [マクロやほかのプラグインとデータをやり取りする (チュートリアル)](messages)
- [ほかのプログラムを実行する (チュートリアル)](external_program)
- [1 つのプラグインに複数のコマンドを用意する (チュートリアル)](several_commands)
