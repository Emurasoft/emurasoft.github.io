# Editor\_EditColumn

現在の CSV 文書の指定された列を移動、コピー、削除、結合、または選択します。このインライン関数を使うか、または
[EE\_EDIT\_COLUMN](../message/ee_edit_column) メッセージを直接送ることができます。

```cpp
HRESULT Editor_EditColumn( HWND hwnd, UINT nFlags, int iColumnFrom1, int iColumnFrom2, int iColumnTo, LPCWSTR pszInsert, UINT nCombineFlags = 0, LPCWSTR pszLocale = NULL );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nFlags`

次の値のいずれかを指定することができます。

| 値 | 意味 |
| --- | --- |
| COLUMN\_MOVE | `iColumnFrom1` から `iColumnFrom2` までの列を `iColumnTo` の前に移動します。 |
| COLUMN\_COPY | `iColumnFrom1` から `iColumnFrom2` までの列を `iColumnTo` の前にコピーします。 |
| COLUMN\_CONCAT | `iColumnFrom1` から `iColumnFrom2` までの列を連結します。オプションとして `pszInsert` を区切りとして使用することができます。 |
| COLUMN\_COALESCE | `iColumnFrom1` から `iColumnFrom2` までの列を、最初の空でない値を使用して、結合します。 |
| COLUMN\_DELETE | `iColumnFrom1` から `iColumnFrom2` までの列を削除します。Version 21.0 以上で利用できます。 |
| COLUMN\_SELECT | `iColumnFrom1` から `iColumnFrom2` までの列を選択します。Version 21.0 以上で利用できます。 |
| COLUMN\_SELECT\_NO\_HEADINGS | `iColumnFrom1` から `iColumnFrom2` までの列をヘディングを除き選択します。Version 21.0 以上で利用できます。 |

`iColumnFrom1`

メッセージを適用する最初の列を指定します。この関数の列のインデックスは 1 を基底とします。

`iColumnFrom2`

メッセージを適用する最後の列を指定します。

`iColumnTo`

COLUMN\_MOVE または COLUMN\_COPY が指定されていると、どの列の前に移動またはコピーするかを指定します。このフィールドは COLUMN\_MOVE、または COLUMN\_COPY が選択されている場合のみ使用されます。最後の列の後に移動またはコピーするには、列の数 + 1 を指定します。

`pszInsert`

列を連結する際に使用する区切り文字列を指定します。このフィールドは COLUMN\_CONCAT が選択されている場合のみ使用されます。

`nCombineFlags`

次の値の組み合わせを指定します。文字列を並べ替えるには SORT\_ENABLED を指定する必要があり、他のフラグと組み合わせて並べ替えの動作を指定します。重複した文字列を削除するには SORT\_DELETE\_DUPLICATE を指定する必要があります。このパラメーターは、 `nFlags` パラメーターに COLUMN\_CONCAT を指定したときのみ使用されます。このパラメーターは省略できます。

| 値 | 説明 |
| --- | --- |
| NORM\_IGNORECASE | 大文字と小文字を区別しないで並べ替えます。 |
| NORM\_IGNOREKANATYPE | ひらがなとカタカナを区別しないで並べ替えます。 |
| NORM\_IGNORENONSPACE | 場所を取らない文字を区別しないで並べ替えます。 |
| NORM\_IGNORESYMBOLS | 記号を無視して並べ替えます。 |
| NORM\_IGNOREWIDTH | 半角文字と全角文字の違いは無視されます。例えば、「Ｃａｔ」と「cat」は同一とみなされます。全角文字は中国語と日本語の文章で使用されているフォーマットです。 |
| SORT\_ASCEND | 昇順に並べ替えます。このフラグが指定されていない場合は、降順に並べ替えます。 |
| SORT\_BINARY\_COMPARISON | ロケールを無視して、高速にバイナリ比較を行います。 |
| SORT\_DATE | 日付と時刻で並べ替えます。 |
| SORT\_DELETE\_DUPLICATE | 重複した文字列を削除します。 |
| SORT\_DIGITSASNUMBERS | \[AからZへ並べ替え\] コマンドまたは \[ZからAへ並べ替え\] コマンドを使用時でも、数字が数として扱われます。例えば、「2」は「10」の前に並べ替えられます。 |
| SORT\_ENABLED | 文字列を並べ替えます。 |
| SORT\_IGNORE\_PREFIX | 数字を並べ替える際、先頭の数字以外の文字は無視されます。 |
| SORT\_IPV4 | IPv4 アドレスを並べ替えます。 |
| SORT\_IPV6 | IPv6 アドレスを並べ替えます。 |
| SORT\_LENGTH | 文字数で並べ替えます。 |
| SORT\_LENGTH\_VIEW | \[短い文字列から長い文字列へ並べ替え\] コマンドまたは \[長い文字列から短い文字列へ並べ替え\] コマンドを使用時、全角文字が2文字として扱われます。 |
| SORT\_NUM | 数字を並べ替えます。 |
| SORT\_GROUP\_IDENTICAL | 出現頻度で並べ替える時、同じ文字列をグループ化します。SORT\_OCCURRENCE と共に指定する必要があります。Version 19.8 以上で利用できます。 |
| SORT\_OCCURRENCE | 出現頻度で並べ替えます。 |
| SORT\_RANDOM | ランダムに並べ替えます。 |
| SORT\_REMOVE\_EMPTY | 空の文字列を削除します。Version 20.0 以上で利用できます。 |
| SORT\_REVERSE | 逆順に並べ替えます。 |
| SORT\_STABLE | 常に順位の位置関係を保ったままソートを行います。このフラグが指定されていると、指定されていない場合に比べて、通常、遅くなります。 |
| SORT\_STRINGSORT | 句読点が記号と同様に扱われます。 |
| SORT\_TEXT | テキストを並べ替えます。 |
| SORT\_WORDS | 単語数で並べ替えます。 |

`pszLocale`

並べ替えで使用するロケールを指定します。これが空の場合、または省略した場合、カスタマイズ ダイアログ ボックスで指定されているロケールを使用します。

## 戻り値

戻り値は HRESULT です。成功すると S\_OK (0) を返します。列が移動もコピーもされなかった場合 (`iColumnTo` が範囲内にある場合など) は S\_FALSE (1) を、失敗するとエラー値を返します。

高速ビュー モードでは、編集が有効な場合と列を選択する操作の場合を除き、E\_NOTIMPL を返します。

## 例

次の例では、CSV 文書の 3 列目を最初の列の前に移動します。ほかの多くの関数と異なり、列の番号は 1 から始まります。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_EditColumn( hwndView, COLUMN_MOVE, 3, 3, 1, NULL );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 19.7 以上で利用できます。
