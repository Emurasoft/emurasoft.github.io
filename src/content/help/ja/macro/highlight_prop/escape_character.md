# EscapeCharacter プロパティ (HighlightProp オブジェクト)

引用符で囲まれた文字列の中で、引用符を通常の文字として扱うために、その前に書く文字を指定します。構成のプロパティの [\[強調(2)\] ページ](../../dlg/properties/highlight2/index) の \[引用符に囲まれた文字列\] グループ \- \[エスケープ文字\] テキスト ボックスに相当します。

### \[JavaScript\]

```javascript
str = object.EscapeCharacter;
object.EscapeCharacter = str;
```

### \[VBScript\]

```vbscript
str = object.EscapeCharacter
object.EscapeCharacter = str
```

## 解説

文字列の最初の 1 文字だけが使用されます。

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Highlight.EscapeCharacter = "\\";
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
