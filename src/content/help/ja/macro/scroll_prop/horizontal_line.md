# HorizontalLine プロパティ (ScrollProp オブジェクト)

カーソルのある行に横線を表示するかどうかを指定します。構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の \[水平罫線\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.HorizontalLine;
object.HorizontalLine = b;
```

### \[VBScript\]

```vbscript
b = object.HorizontalLine
object.HorizontalLine = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Scroll.HorizontalLine = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
