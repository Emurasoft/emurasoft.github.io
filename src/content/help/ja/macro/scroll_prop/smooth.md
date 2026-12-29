# Smooth プロパティ (ScrollProp オブジェクト)

ウィンドウを滑らかにスクロールするかどうかを指定します。構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の \[スムーズ スクロール\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.Smooth;
object.Smooth = b;
```

### \[VBScript\]

```vbscript
b = object.Smooth
object.Smooth = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Scroll.Smooth = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
