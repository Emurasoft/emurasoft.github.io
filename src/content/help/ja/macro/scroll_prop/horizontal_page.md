# HorizontalPage プロパティ (ScrollProp オブジェクト)

行が短い場合でも、常に右に 1 ページ分スクロールできるようにするかどうかを指定します。構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の
\[1頁の水平スクロールを常に有効\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.HorizontalPage;
object.HorizontalPage = b;
```

### \[VBScript\]

```vbscript
b = object.HorizontalPage
object.HorizontalPage = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Scroll.HorizontalPage = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
