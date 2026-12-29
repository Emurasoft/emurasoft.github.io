# ShowIndentGuides プロパティ (MarkProp オブジェクト)

インデントの位置を示す縦線を表示するかどうかを指定します。構成のプロパティの [\[記号\] ページ](../../dlg/properties/marks/index) の \[インデント ガイドを表示\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.ShowIndentGuides;
object.ShowIndentGuides = b;
```

### \[VBScript\]

```vbscript
b = object.ShowIndentGuides
object.ShowIndentGuides = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Mark.ShowIndentGuides = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 8.00 以上で利用できます。
