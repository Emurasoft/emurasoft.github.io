# Add メソッド (HighlightList コレクション)

強調表示する単語を追加します。

### \[JavaScript\]

```javascript
list.Add( sName, nColor, bWord, bRightSide, bRightAll, bCase, bInsideTag, bRegExp );
```

### \[VBScript\]

```vbscript
list.Add sName, nColor, bWord, bRightSide, bRightAll, bCase, bInsideTag, bRegExp
```

## パラメーター

`sName`

追加するアイテム名を指定します。

`nColor`

強調文字列の色を指定します。値については、[Color プロパティ](../highlight_item/color) を参照してください。

`bWord`

構成のプロパティの [\[強調(1)\] ページ](../../dlg/properties/highlight1/index) の \[単語のみ\] チェック ボックスに相当します。

`bRightSide`

構成のプロパティの [\[強調(1)\] ページ](../../dlg/properties/highlight1/index) の \[行の右を強調\] チェック ボックスに相当します。

`bRightAll`

構成のプロパティの [\[強調(1)\] ページ](../../dlg/properties/highlight1/index) の \[行の右全部を強調\] チェック ボックスに相当します。

`bCase`

構成のプロパティの [\[強調(1)\] ページ](../../dlg/properties/highlight1/index) の \[大文字と小文字を区別する\] チェック ボックスに相当します。

`bInsideTag`

構成のプロパティの [\[強調(1)\] ページ](../../dlg/properties/highlight1/index) の
\[タグの内側のみ\] チェック ボックスに相当します。

`bRegExp`

構成のプロパティの [\[強調(1)\] ページ](../../dlg/properties/highlight1/index) の
\[正規表現\] チェック ボックスに相当します。

## 例

### \[JavaScript\]

次の例では、「ERROR」から行末までを強調表示します。

```javascript
cfg = document.Config;
cfg.Highlight.Enabled = true;
cfg.Highlight.List.Add( "ERROR", 1, true, false, true, true, false, false );
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
