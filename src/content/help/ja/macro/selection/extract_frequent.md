# ExtractFrequent メソッド (Selection オブジェクト)

頻出文字列を抽出して新規文書を作成します。

### \[JavaScript\]

```javascript
document.selection.ExtractFrequent( [ nType [, nFlags [, nCsvFormat [, nNumOfLines [, sIgnore ] ] ] ] ] );
```

### \[VBScript\]

```vbscript
document.selection.ExtractFrequent [ nType [, nFlags [, nCsvFormat [, nNumOfLines [, sIgnore ] ] ] ] ]
```

## 引数

`nType`

省略可能。次の値のいずれかを指定します。省略すると、eeFreqTypeLines が使用されます。

| 値 | 意味 |
| --- | --- |
| eeFreqTypeLines | 頻出する行の一覧を作成します。 |
| eeFreqTypeWords | 頻出する単語の一覧を作成します。単語は英数字でない文字に囲まれた文字列であり、\[カスタマイズ\] ダイアログ ボックスの [\[編集\] ページ](../../dlg/customize/edit/index) の \[次の文字を英数字として扱う\] テキスト ボックスでカスタマイズできます。 |
| eeFreqTypeCells | 頻出するセルの一覧を作成します。このオプションは CSV 文書がアクティブの時のみ利用可能です。 |
| eeFreqTypeIPv4 | 頻出するIPv4 アドレスの一覧を作成します。 |
| eeFreqTypeIPv6 | 頻出するIPv6 アドレスの一覧を作成します。 |
| eeFreqTypeUri | 頻出する URI の一覧を作成します。 |
| eeFreqTypeEmail | 頻出する電子メール アドレスの一覧を作成します。 |

`nFlags`

省略可能。次の値の組み合わせを指定します。省略すると、0 が使用されます。

| 値 | 意味 |
| --- | --- |
| eeFindReplaceCase | 大文字と小文字を区別して検索します。 |
| eeFindReplaceOpenDoc | 同じフレーム ウィンドウ内に開いているすべての文書から検索します。 |
| eeFindReplaceSelOnly | 選択範囲のみ検索します。 |

`nCsvFormat`

省略可能。表示に使用する CSV フォーマットを、\[カスタマイズ\] ダイアログ ボックスの [\[CSVフォーマット\] ページ](../../dlg/customize/csv/index) の一覧にある 1 から始まるインデックスで指定します。0 を指定するか省略すると、 \[頻出文字列を抽出\] ダイアログ ボックスで最後に選択された CSV フォーマットが使用されます。

`nNumOfLines`

省略可能。抽出する文字列の最大数を指定します。実際の出力は、同じ頻度だけ検出された複数の文字列をすべて含めるため、この数を超える場合があります。0 を指定するか省略すると、 \[頻出文字列を抽出\] ダイアログ ボックスで最後に設定された数が使用されます。

`sIgnore`

省略可能。頻出文字列を数える間、無視する文字列の一覧を指定します。複数の文字列は、LF (\\n) で区切る必要があります。省略すると、空の文字列が使用されます。

## 解説

ウィンドウのタブが有効である必要があります。

## 例

### \[JavaScript\]

次の例では、文書の頻出単語の一覧を新しい文書に作成します。

```javascript
document.selection.ExtractFrequent( eeFreqTypeWords );
```

## バージョン

EmEditor Professional Version 21.9 以上で利用できます。
