# FastCursorMove プロパティ (ScrollProp オブジェクト)

矢印キーを押したままにしている時に、カーソルを 2 文字または 2 行ずつ移動するかどうかを指定します。構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の
\[カーソル移動の高速化\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.FastCursorMove;
object.FastCursorMove = b;
```

### \[VBScript\]

```vbscript
b = object.FastCursorMove
object.FastCursorMove = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Scroll.FastCursorMove = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
