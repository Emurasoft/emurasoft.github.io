# VerticalPage プロパティ (ScrollProp オブジェクト)

最後の行より下に、常に 1 ページ分スクロールできるようにするかどうかを指定します。構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の
\[1頁の垂直スクロールを常に有効\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.VerticalPage;
object.VerticalPage = b;
```

### \[VBScript\]

```vbscript
b = object.VerticalPage
object.VerticalPage = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Scroll.VerticalPage = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
