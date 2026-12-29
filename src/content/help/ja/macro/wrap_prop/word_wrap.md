# WordWrap プロパティ (WrapProp オブジェクト)

単語の途中で分割されないように、単語の間で行を折り返すかどうかを指定します。構成のプロパティの [\[禁則文字\] ページ](../../dlg/properties/wrap/index) の
\[欧文ワード ラップを行う\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.WordWrap;
object.WordWrap = b;
```

### \[VBScript\]

```vbscript
b = object.WordWrap
object.WordWrap = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Wrap.WordWrap = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
