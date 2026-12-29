# VerticalBar プロパティ (ScrollProp オブジェクト)

垂直スクロール バーをいつ表示するかを指定します。構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の
\[垂直スクロール バー\] ドロップダウン リスト ボックスに相当します。

### \[JavaScript\]

```javascript
n = object.VerticalBar;
object.VerticalBar = n;
```

### \[VBScript\]

```vbscript
n = object.VerticalBar
object.VerticalBar = n
```

## 解説

値は次のいずれかです。

|     |     |
| --- | --- |
| 0 | 垂直スクロール バーを表示しません。 |
| 1 | 必要な時だけ垂直スクロール バーを表示します。 |
| 2 | 常に垂直スクロール バーを表示します。 |

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Scroll.VerticalBar = 1;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
