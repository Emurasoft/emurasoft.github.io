# Editor\_ExtractFrequent

頻出文字列を抽出して新規文書を作成します。このインライン関数を使うか、または [EE\_EXTRACT\_FREQUENT メッセージ](../message/ee_extract_frequent) を直接送ることができます。

```cpp
LRESULT Editor_ExtractFrequent( HWND hwnd, UINT nType, UINT nNumOfLines, UINT iCsvFormat, UINT64 nFlags, LPCWSTR pszIgnore );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nType`

次のいずれかの値を指定します。

| 値 | 意味 |
| --- | --- |
| FREQ\_TYPE\_LINES | 頻出する行の一覧を作成します。 |
| FREQ\_TYPE\_WORDS | 頻出する単語の一覧を作成します。単語は英数字でない文字に囲まれた文字列であり、\[カスタマイズ\] ダイアログ ボックスの [\[編集\] ページ](../../dlg/customize/edit/index) の \[次の文字を英数字として扱う\] テキスト ボックスでカスタマイズできます。 |
| FREQ\_TYPE\_CELLS | 頻出するセルの一覧を作成します。このオプションは CSV 文書がアクティブの時のみ利用可能です。 |
| FREQ\_TYPE\_IPV4 | 頻出するIPv4 アドレスの一覧を作成します。 |
| FREQ\_TYPE\_IPV6 | 頻出するIPv6 アドレスの一覧を作成します。 |
| FREQ\_TYPE\_URI | 頻出するURIの一覧を作成します。Version 24.0 以上で利用できます。 |
| FREQ\_TYPE\_EMAIL | 頻出するメール アドレスの一覧を作成します。Version 24.0 以上で利用できます。 |

`nNumOfLines`

抽出する文字列の最大数を指定します。実際の出力は、同じ頻度だけ検出された複数の文字列をすべて含めるため、この数を超える場合があります。0 を指定すると、\[頻出文字列を抽出\] ダイアログ ボックスで最後に指定した数が使用されます。

`iCsvFormat`

表示に使用する CSV フォーマットを、1 を基底とするインデックスで指定します。0 を指定すると、\[頻出文字列を抽出\] ダイアログ ボックスで最後に選択したフォーマットが使用されます。

`nFlags`

次の値を組み合わせて指定します。

| 値 | 意味 |
| --- | --- |
| FLAG\_FIND\_CASE | 大文字と小文字を区別して検索します。 |
| FLAG\_FIND\_OPEN\_DOC | 同じフレーム ウィンドウ内に開いているすべての文書から検索します。 |
| FLAG\_FIND\_SEL\_ONLY | 選択範囲のみ検索します。FLAG\_FIND\_OPEN\_DOC と組み合わせた場合は無視されます。 |

`pszIgnore`

頻出文字列を数える間、無視する文字列の一覧を指定します。複数の文字列は、LF (\\n) で区切る必要があります。NULL を指定することもできます。

## 戻り値

エラーが発生すると、負の値を返します。

ウィンドウのタブが有効である必要があります。有効でない場合、この関数は失敗します。

## 例

次の例では、出現回数の多い 10 個の単語の一覧を、新しい文書に表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_ExtractFrequent( hwndView, FREQ_TYPE_WORDS, 10, 0, 0, L"" );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 21.9 以上で利用できます。
