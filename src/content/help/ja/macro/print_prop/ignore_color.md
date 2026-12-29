# IgnoreColor プロパティ (PrintProp オブジェクト)

色と下線を付けずに印刷するかどうかを指定します。構成のプロパティの [\[印刷\] ページ](../../dlg/properties/print/index) の
\[色と下線を無効にする\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.IgnoreColor;
object.IgnoreColor = b;
```

### \[VBScript\]

```vbscript
b = object.IgnoreColor
object.IgnoreColor = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Print.IgnoreColor = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
