# Kinsoku プロパティ (WrapProp オブジェクト)

[`KinsokuBegin`](kinsoku_begin) プロパティの文字が行頭に、[`KinsokuEnd`](kinsoku_end) プロパティの文字が行末に来ないように折り返すかどうかを指定します。構成のプロパティの [\[禁則文字\] ページ](../../dlg/properties/wrap/index) の
\[禁則処理を行う\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.Kinsoku;
object.Kinsoku = b;
```

### \[VBScript\]

```vbscript
b = object.Kinsoku
object.Kinsoku = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Wrap.Kinsoku = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
