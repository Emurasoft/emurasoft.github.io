# 文字列を取得、変更する (チュートリアル)

ほとんどのプラグインは、文字列を取得し、変更して、文書に書き戻します。以下の例は、[最初のプラグインを作成する (チュートリアル)](first_plugin)の `OnCommand` 関数と置き換えて使用してください。 {{win}}

## 選択した文字列を変更する

次の例では、選択した文字列を引用符で囲みます。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	std::vector<WCHAR> buf( nSize + 1 );
	Editor_GetSelTextW( hwndView, buf.size(), buf.data() );

	std::wstring str = L"\"";
	str += buf.data();
	str += L"\"";
	Editor_InsertW( hwndView, str.c_str(), true );
}
```

多くの関数は、このように使用します。最初にサイズ 0 を指定して関数を呼び出すと、バッファーに必要なサイズが返されます。次に、バッファーを指定してもう一度呼び出します。この方法なら、どのような長さの文字列でも安全に処理できます。

[`Editor_InsertW`](../macro/editor_insertw) は、選択した文字列を置き換えます。何も選択されていない場合は、文字列を挿入します。[`Editor_InsertStringW`](../macro/editor_insertstringw) も同じですが、上書きモードでは、カーソルまたは選択範囲の後ろの文字も上書きします。

## 文書全体を変更する

次の例では、すべてのタブを 4 つの空白に置き換えます。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetTextW( hwndView, 0, NULL );
	std::vector<WCHAR> buf( nSize + 1 );
	if( Editor_GetTextW( hwndView, buf.size(), buf.data() ) == 0 )  return;

	std::wstring strOut;
	for( LPCWSTR p = buf.data(); *p; p++ ){
		if( *p == L'\t' )  strOut += L"    ";
		else strOut += *p;
	}
	Editor_ExecCommand( hwndView, EEID_EDIT_SELECT_ALL );
	Editor_InsertW( hwndView, strOut.c_str(), true );
}
```

この方法は、フィルターが有効でなく、文書にヘディング行がない場合だけ使用してください。`Editor_GetTextW` は、CSV 文書のヘディング行やフィルターで非表示になっている行も返しますが、`EEID_EDIT_SELECT_ALL` はそれらの行を選択しないため、それらの行が文書の中で重複してしまいます。

ある文字列を別の文字列に置き換えるだけなら、[`Editor_FindReplace`](../macro/editor_findreplace) 関数を使用するほうが簡単で高速です。文書全体の文字列を取得するのは、検索と置換では実行できない変更の場合だけにしてください。1 GB のファイルでは、このようなコピーに 2 GB を超えるメモリが必要です。大きなファイルを扱う可能性がある場合は、[行](lines)ごとに処理してください。

## 文字列の改行コード

`Editor_GetTextW` と `Editor_GetSelTextW` は、改行コードを文書にあるとおり (CR+LF、LF のみ、CR のみ) に返します。文字列を挿入する時に最後のパラメーターに `true` を指定すると、文字列の改行コードが文書の改行コードに変更されます。指定しない場合は、そのまま挿入されます。

## 関連項目

- [各行を処理する (チュートリアル)](lines)
- [検索、置換する (チュートリアル)](search)
- [Editor\_GetSelTextW](../macro/editor_getseltextw)
- [多数の変更をまとめる、元に戻す (チュートリアル)](undo)
- [便利な補助関数を使用する (チュートリアル)](helpers)
- [クリップボードとその履歴を使用する (チュートリアル)](clipboard)
- [短くて便利なプラグインの例 (チュートリアル)](recipes)
