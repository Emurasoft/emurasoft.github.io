# SmoothSpeed プロパティ (ScrollProp オブジェクト)

スムーズ スクロールの速度を指定します。構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の \[速度\] スライダーに相当します。

### \[JavaScript\]

```javascript
n = object.SmoothSpeed;
object.SmoothSpeed = n;
```

### \[VBScript\]

```vbscript
n = object.SmoothSpeed
object.SmoothSpeed = n
```

## 解説

値は 1 から 9 まで指定できます。この範囲外の値を指定するとエラーが発生します。

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Scroll.SmoothSpeed = 5;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
