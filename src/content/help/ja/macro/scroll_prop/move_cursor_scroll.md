# MoveCursorScroll プロパティ (ScrollProp オブジェクト)

スクロールする時に、カーソルも移動するかどうかを指定します。構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の \[スクロールでカーソルも移動\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.MoveCursorScroll;
object.MoveCursorScroll = b;
```

### \[VBScript\]

```vbscript
b = object.MoveCursorScroll
object.MoveCursorScroll = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Scroll.MoveCursorScroll = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
