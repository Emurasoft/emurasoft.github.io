# CharacterSpace プロパティ (DisplayProp オブジェクト)

文字と文字の間隔を、ピクセル単位で指定します。構成のプロパティの [\[表示\] ページ](../../dlg/properties/display/index) の \[文字間\] テキスト ボックスに相当します。

### \[JavaScript\]

```javascript
n = object.CharacterSpace;
object.CharacterSpace = n;
```

### \[VBScript\]

```vbscript
n = object.CharacterSpace
object.CharacterSpace = n
```

## 解説

値は 0 から 30 まで指定できます。この範囲外の値を指定するとエラーが発生します。

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Display.CharacterSpace = 1;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
