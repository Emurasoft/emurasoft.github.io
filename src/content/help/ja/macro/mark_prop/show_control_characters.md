# ShowControlCharacters プロパティ (MarkProp オブジェクト)

制御文字を表示するかどうかを指定します。構成のプロパティの [\[記号\] ページ](../../dlg/properties/marks/index) の \[制御文字を表示\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.ShowControlCharacters;
object.ShowControlCharacters = b;
```

### \[VBScript\]

```vbscript
b = object.ShowControlCharacters
object.ShowControlCharacters = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Mark.ShowControlCharacters = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
