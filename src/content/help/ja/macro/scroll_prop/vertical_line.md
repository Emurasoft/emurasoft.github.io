# VerticalLine プロパティ (ScrollProp オブジェクト)

カーソルのある桁に縦線を表示するかどうかを指定します。構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の \[垂直罫線\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.VerticalLine;
object.VerticalLine = b;
```

### \[VBScript\]

```vbscript
b = object.VerticalLine
object.VerticalLine = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Scroll.VerticalLine = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
