# DoubleLineScroll プロパティ (ScrollProp オブジェクト)

ウィンドウを 2 行ずつスクロールするかどうかを指定します。構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の
\[2行スクロール\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.DoubleLineScroll;
object.DoubleLineScroll = b;
```

### \[VBScript\]

```vbscript
b = object.DoubleLineScroll
object.DoubleLineScroll = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Scroll.DoubleLineScroll = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
