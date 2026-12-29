# ShowReturns プロパティ (MarkProp オブジェクト)

改行コードの記号を表示するかどうかを指定します。構成のプロパティの [\[記号\] ページ](../../dlg/properties/marks/index) の \[改行コード表示\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.ShowReturns;
object.ShowReturns = b;
```

### \[VBScript\]

```vbscript
b = object.ShowReturns
object.ShowReturns = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Mark.ShowReturns = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
