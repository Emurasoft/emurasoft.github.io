# Editor\_Convert

文字変換を行います。このインライン関数を使うか、または [EE\_CONVERT](../message/ee_convert)
または [EE\_CONVERT\_EX](../message/ee_convert_ex)
メッセージを直接送ることができます。

```cpp
BOOL Editor_Convert( HWND hwnd, UINT nFlags, LPCWSTR szChars = NULL, LPCWSTR pszSeparator = NULL, UINT nSortFlags = 0, LPCWSTR pszLocale = NULL );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nFlags`

FLAG\_MAKE\_LOWER から FLAG\_SORT\_SPLIT\_STRINGS までの値のいずれかを指定します。これらの値を互いに組み合わせることはできません。FLAG\_CONVERT\_SELECT\_ALL およびそれより後の値と組み合わせることができます。

| 定数 | 説明 |
| --- | --- |
| FLAG\_MAKE\_LOWER | 小文字に変換します |
| FLAG\_MAKE\_UPPER | 大文字に変換します |
| FLAG\_HAN\_TO\_ZEN | 全角に変換します |
| FLAG\_ZEN\_TO\_HAN | 半角に変換します |
| FLAG\_CAPITALIZE | 単語の最初の文字を大文字に変換します |
| FLAG\_MAKE\_LOWER\_L | 小文字に変換します (ロケール依存) |
| FLAG\_MAKE\_UPPER\_L | 大文字に変換します (ロケール依存) |
| FLAG\_CAPITALIZE\_L | 単語の最初の文字を大文字に変換します (ロケール依存) |
| FLAG\_NORM\_FORM\_C | Unicode 正規化形式 C (NFC) に正規化します。 |
| FLAG\_NORM\_FORM\_D | Unicode 正規化形式 D (NFD) に正規化します。 |
| FLAG\_NORM\_FORM\_KC | Unicode 正規化形式 KC (NFKC) に正規化します。 |
| FLAG\_NORM\_FORM\_KD | Unicode 正規化形式 KD (NFKD) に正規化します。 |
| FLAG\_TRIM\_RIGHT | 最後の空白を削除します。 |
| FLAG\_TRIM\_LEFT | 先頭の空白を削除します。 |
| FLAG\_INDENT | 選択した行をインデントします。Version 24.0 以上で利用できます。 |
| FLAG\_UNINDENT | 選択した行を逆インデントします。Version 24.0 以上で利用できます。 |
| FLAG\_ENCODE\_HTML\_CHAR\_REF | 文字を HTML 数値文字参照に変換します。 |
| FLAG\_ENCODE\_HTML\_CHAR\_ENTITY\_REF | 文字を HTML 文字実体参照に変換します。 |
| FLAG\_DECODE\_HTML\_CHAR\_REF | HTML 文字参照をデコードします。 |
| FLAG\_ENCODE\_UCN | 文字を Universal Character Names に変換します。 |
| FLAG\_DECODE\_UCN | Universal Character Names をデコードします。 |
| FLAG\_ENCODE\_PERCENT | 文字をパーセント エンコーディングに変換します。 |
| FLAG\_ENCODE\_PERCENT\_UTF8 | 文字を UTF-8 のパーセント エンコーディングに変換します。 |
| FLAG\_DECODE\_PERCENT | パーセント エンコーディングをデコードします。 |
| FLAG\_DECODE\_PERCENT\_UTF8 | UTF-8 のパーセント エンコーディングをデコードします。 |
| FLAG\_ENCODE\_BASE64 | Base64 にエンコードします。 |
| FLAG\_ENCODE\_BASE64\_UTF8 | UTF-8 で Base64 にエンコードします。 |
| FLAG\_DECODE\_BASE64 | Base64 をデコードします。 |
| FLAG\_DECODE\_BASE64\_UTF8 | UTF-8 の Base64 をデコードします。 |
| FLAG\_DECODE\_MIME\_BASE64 | MIME Base64 をデコードします。Version 22.5.1 以上で利用できます。 |
| FLAG\_MARKDOWN\_TO\_HTML | Markdown を HTML に変換します。Version 25.0 以上で利用できます。 |
| FLAG\_HTML\_TO\_MARKDOWN | HTML を Markdown に変換します。Version 25.0 以上で利用できます。 |
| FLAG\_MARKDOWN\_TO\_TEXT | Markdown をプレーン テキストに変換します。Version 25.0 以上で利用できます。 |
| FLAG\_HTML\_TO\_TEXT | HTML をプレーン テキストに変換します。Version 25.0 以上で利用できます。 |
| FLAG\_SORT\_SPLIT\_STRINGS | 選択範囲の文字列を `pszSeparator` パラメーターで分割し、`nSortFlags` パラメーターの指定に従って、分割文字列を並べ替えるか、重複を削除します。`pszSeparator` は空であってはならず、`nSortFlags` には SORT\_ENABLED または SORT\_DELETE\_DUPLICATE を含める必要があります。 |
| FLAG\_CONVERT\_SELECT\_ALL | テキスト全部を対象とします。これが指定されていない場合、選択テキストのみを対象とします。 |
| FLAG\_CONVERT\_KATA | かたかなを対象とします |
| FLAG\_CONVERT\_ALPHANUMERIC | 英数字を対象とします |
| FLAG\_CONVERT\_MARK | 記号を対象とします |
| FLAG\_CONVERT\_SPACE | 空白を対象とします |
| FLAG\_CONVERT\_KANA\_MARK | かな記号を対象とします |
| FLAG\_CONVERT\_CUSTOM | FLAG\_HAN\_TO\_ZEN または FLAG\_ZEN\_TO\_HAN が指定されている場合、szChars パラメーターは、変換する個々の文字を指定します。この値を指定する場合は、szChars パラメーターも指定する必要があり、FLAG\_CONVERT\_KATA、FLAG\_CONVERT\_ALPHANUMERIC、FLAG\_CONVERT\_MARK、FLAG\_CONVERT\_SPACE、FLAG\_CONVERT\_KANA\_MARK の値は無視されます。 |
| FLAG\_JAPANESE\_YEN | U+005C (REVERSE SOLIDUS) を U+FFE5 (FULLWIDTH YEN SIGN) に変換します。逆も同じです。 |
| FLAG\_KOREAN\_WON | U+005C (REVERSE SOLIDUS) を U+FFE6 (FULLWIDTH WON SIGN) に変換します。逆も同じです。 |
| FLAG\_RIGHT\_SINGLE\_QUOTATION | U+0027 (APOSTROPHE) を U+2019 (RIGHT SINGLE QUOTATION MARK) に変換します。逆も同じです。 |
| FLAG\_RIGHT\_DOUBLE\_QUOTATION | U+0022 (QUOTATION MARK) を U+201D (RIGHT DOUBLE QUOTATION MARK) に変換します。逆も同じです。 |

FLAG\_HAN\_TO\_ZEN または FLAG\_ZEN\_TO\_HAN を指定する場合は、FLAG\_CONVERT\_KATA、FLAG\_CONVERT\_ALPHANUMERIC、FLAG\_CONVERT\_MARK、FLAG\_CONVERT\_SPACE、FLAG\_CONVERT\_KANA\_MARK、FLAG\_CONVERT\_CUSTOM のうち 1 つ以上も指定する必要があります。指定しない場合、変換は失敗します。

`szChars`

FLAG\_CONVERT\_CUSTOM が指定されている場合、変換する個々の文字の組み合わせを設定できます。FLAG\_HAN\_TO\_ZEN で全角文字に変換する場合でも、文字の全角形を指定します。使用しない場合は、このパラメーターを NULL に設定します。

`pszSeparator`

文字列を分割する際に使用する区切り文字列を指定します。このパラメーターは、FLAG\_SORT\_SPLIT\_STRINGS が指定されている場合のみ使用されます。

`nSortFlags`

このパラメーターは、FLAG\_SORT\_SPLIT\_STRINGS が指定されている場合のみ使用されます。次の値の組み合わせを指定します。分割文字列を並べ替えるには SORT\_ENABLED を指定する必要があり、他のフラグと組み合わせて並べ替えの動作を指定します。重複した分割文字列を削除するには SORT\_DELETE\_DUPLICATE を指定する必要があります。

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
| SORT\_DELETE\_DUPLICATE | 重複した分割文字列を削除します。 |
| SORT\_DIGITSASNUMBERS | \[AからZへ並べ替え\] コマンドまたは \[ZからAへ並べ替え\] コマンドを使用時でも、数字が数として扱われます。例えば、「2」は「10」の前に並べ替えられます。 |
| SORT\_ENABLED | 分割文字列を並べ替えます。 |
| SORT\_IGNORE\_PREFIX | 数字を並べ替える際、先頭の数字以外の文字は無視されます。 |
| SORT\_IPV4 | IPv4 アドレスを並べ替えます。 |
| SORT\_IPV6 | IPv6 アドレスを並べ替えます。 |
| SORT\_LENGTH | 文字数で並べ替えます。 |
| SORT\_LENGTH\_VIEW | \[短い文字列から長い文字列へ並べ替え\] コマンドまたは \[長い文字列から短い文字列へ並べ替え\] コマンドを使用時、全角文字が2文字として扱われます。 |
| SORT\_NUM | 数字を並べ替えます。 |
| SORT\_GROUP\_IDENTICAL | 出現頻度で並べ替える時、同じ文字列をグループ化します。SORT\_OCCURRENCE と共に指定する必要があります。 |
| SORT\_OCCURRENCE | 出現頻度で並べ替えます。 |
| SORT\_RANDOM | ランダムに並べ替えます。 |
| SORT\_REVERSE | 逆順に並べ替えます。 |
| SORT\_STABLE | 常に順位の位置関係を保ったままソートを行います。このフラグが指定されていると、指定されていない場合に比べて、通常、遅くなります。 |
| SORT\_STRINGSORT | 句読点が記号と同様に扱われます。 |
| SORT\_TEXT | テキストを並べ替えます。 |
| SORT\_WORDS | 単語数で並べ替えます。 |

`pszLocale`

並べ替えで使用するロケールを指定します。これが空の場合、カスタマイズ ダイアログ ボックスで指定されているロケールを使用します。

## 戻り値

成功すると 0 以外を返します。失敗すると 0 を返します。何も変更されなかった場合も、メッセージは成功します。文書が書き換え禁止の場合、または何も選択されておらず FLAG\_CONVERT\_SELECT\_ALL も指定されていない場合、メッセージは失敗します。FLAG\_INDENT と FLAG\_UNINDENT は、何も選択されていない場合、現在の行を変換します。

## 例

次の例では、選択した文字列を大文字に変換します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Convert( hwndView, FLAG_MAKE_UPPER );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Professional Version 22.1 以上で利用できます。
