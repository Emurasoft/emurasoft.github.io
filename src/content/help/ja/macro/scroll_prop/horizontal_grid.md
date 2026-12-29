# HorizontalGrid プロパティ (ScrollProp オブジェクト)

各行の下に横線を表示するかどうかを指定します。構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の
\[水平グリッド\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.HorizontalGrid;
object.HorizontalGrid = b;
```

### \[VBScript\]

```vbscript
b = object.HorizontalGrid
object.HorizontalGrid = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Scroll.HorizontalGrid = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 10.00 以上で利用できます。
