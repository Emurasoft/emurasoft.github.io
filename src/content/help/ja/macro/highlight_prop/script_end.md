# ScriptEnd プロパティ (HighlightProp オブジェクト)

文書の中のスクリプトを終了する文字列を指定します。構成のプロパティの [\[強調(2)\] ページ](../../dlg/properties/highlight2/index) の \[スクリプト\] グループ \- \[終了\] テキスト ボックスに相当します。

### \[JavaScript\]

```javascript
str = object.ScriptEnd;
object.ScriptEnd = str;
```

### \[VBScript\]

```vbscript
str = object.ScriptEnd
object.ScriptEnd = str
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Highlight.ScriptEnd = "%>";
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
