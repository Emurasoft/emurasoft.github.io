# CrLfDifferent プロパティ (MarkProp オブジェクト)

CR と LF を異なる記号で表示するかどうかを指定します。構成のプロパティの [\[記号\] ページ](../../dlg/properties/marks/index) の \[CRとLFを区別して表示\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.CrLfDifferent;
object.CrLfDifferent = b;
```

### \[VBScript\]

```vbscript
b = object.CrLfDifferent
object.CrLfDifferent = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Mark.CrLfDifferent = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
