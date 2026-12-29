# HorizontalBar プロパティ (ScrollProp オブジェクト)

水平スクロール バーをいつ表示するかを指定します。構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の
\[水平スクロール バー\] ドロップダウン リスト ボックスに相当します。

### \[JavaScript\]

```javascript
n = object.HorizontalBar;
object.HorizontalBar = n;
```

### \[VBScript\]

```vbscript
n = object.HorizontalBar
object.HorizontalBar = n
```

## 解説

値は次のいずれかです。

|     |     |
| --- | --- |
| 0 | 水平スクロール バーを表示しません。 |
| 1 | 必要な時だけ水平スクロール バーを表示します。 |
| 2 | 常に水平スクロール バーを表示します。 |

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Scroll.HorizontalBar = 1;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
