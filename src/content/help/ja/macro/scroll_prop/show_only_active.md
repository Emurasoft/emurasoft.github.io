# ShowOnlyActive プロパティ (ScrollProp オブジェクト)

ウィンドウが分割されている場合に、アクティブなペインにだけスクロール バーを表示するかどうかを指定します。構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の \[アクティブ ペインの中だけスクロール バーを表示\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.ShowOnlyActive;
object.ShowOnlyActive = b;
```

### \[VBScript\]

```vbscript
b = object.ShowOnlyActive
object.ShowOnlyActive = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Scroll.ShowOnlyActive = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
