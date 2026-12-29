# ShowEOF プロパティ (MarkProp オブジェクト)

文書の末尾に記号を表示するかどうかを指定します。構成のプロパティの [\[記号\] ページ](../../dlg/properties/marks/index) の \[EOF表示\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.ShowEOF;
object.ShowEOF = b;
```

### \[VBScript\]

```vbscript
b = object.ShowEOF
object.ShowEOF = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Mark.ShowEOF = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
