# Editor\_OverwriteW

カーソル位置にUnicode文字列を上書きします。このインライン関数を使うか、または
[EE\_INSERT\_STRINGWメッセージ](../message/ee_insert_stringw) を直接送ることができます。

カーソルの後ろの文字を、文字列の文字数と同じ数だけ上書きします。上書きするのは行末までです。テキストが選択されている場合は、先に選択範囲を削除してから、その後ろの文字を上書きします。箱型選択と複数選択の場合は、選択範囲を置き換えるだけです。

```cpp
void Editor_OverwriteW( HWND hwnd, LPCWSTR szString, bool bKeepDestReturnType = false );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`szString`

上書きする文字列を指定します。

`bKeepDestReturnType`

上書き先の改行コード （CR のみ、LF のみ、または CR + LF) が保持されることを指定します。このパラメーターが省略されると、EmEditor は szString のパラメーターで指定された改行コードを保持します。

## 戻り値

戻り値は利用されません。

## 例

次の例では、カーソル位置の文字に `[x]` を上書きします。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_OverwriteW( hwndView, L"[x]" );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

bKeepDestReturnType パラメーターは、EmEditor Version 7.00 以上で利用できます。
