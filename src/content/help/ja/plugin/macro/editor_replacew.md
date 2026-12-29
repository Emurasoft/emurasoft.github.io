# Editor\_ReplaceW

Unicode文字列を置換します。このインライン関数は使用されなくなります。新しいプラグインは、[Editor\_FindReplace インライン関数](editor_findreplace) を使用してください。このインライン関数を使うか、または [EE\_REPLACEW メッセージ](../message/ee_replacew) を直接送ることができます。

```cpp
int Editor_ReplaceW( HWND hwnd, UINT nFlags, LPCWSTR szFindReplace );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nFlags`

次の値の組み合わせになります。

| 定数 | 説明 |
| --- | --- |
| FLAG\_FIND\_CASE | 大文字と小文字を区別します。 |
| FLAG\_FIND\_EMBEDDED\_NL | CSV文書に埋め込まれた改行コードを検索し、その他の改行コードは検索しません。 |
| FLAG\_FIND\_ESCAPE | エスケープ シーケンスを使用します。 |
| FLAG\_FIND\_NO\_PROMPT | 検索する文字列が見つからなくてもプロンプト ダイアログ ボックスを表示しません。 |
| FLAG\_FIND\_ONLY\_WORD | 単語のみを検索します。 |
| FLAG\_FIND\_OPEN\_DOC | 同じフレーム ウィンドウ内に開いているすべての文書から検索します。 |
| FLAG\_FIND\_REG\_EXP | 正規表現を使って検索します。 |
| FLAG\_FIND\_SAVE\_HISTORY | 次の検索用に、検索文字列を保存します。 |
| FLAG\_REPLACE\_ALL | すべて置換します。 |
| FLAG\_REPLACE\_SEL\_ONLY | すべて置換の場合に選択範囲のテキストのみを対象とします。FLAG\_REPLACE\_ALL とともに指定する必要があります。 |

`szFindReplace`

検索する文字列と置換後の文字列を指定します。検索する文字列、置換後の文字列の順に指定し、検索する文字列と置換後の文字列の間、置換後の文字列の後にヌル文字
('\\0') を指定します。

## 戻り値

成功すると 0 以外を返します。失敗すると 0 を返します。FLAG\_REPLACE\_ALL が指定されている場合、戻り値は置換された数になります。文字列が見つからない場合は 0、エラーが発生した場合は -1 になります。高速ビュー モードでは、このメッセージは常に失敗します。代わりに [EE\_FIND\_REPLACE](../message/ee_find_replace) メッセージを使用してください。

## 例

次の例では、すべての `colour` を `color` に置換します。検索する文字列と置換後の文字列は、ヌル文字で区切ります。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_ReplaceW( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_CASE | FLAG_FIND_NO_PROMPT, L"colour\0color" );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
