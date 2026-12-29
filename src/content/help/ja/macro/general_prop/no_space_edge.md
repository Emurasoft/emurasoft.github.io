# NoSpaceEdge プロパティ (GeneralProp オブジェクト)

行番号を表示していない時に、ウィンドウの左端に空白を入れずに文字を表示するかどうかを指定します。構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の \[ウィンドウ左端に空白を入れない\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.NoSpaceEdge;
object.NoSpaceEdge = b;
```

### \[VBScript\]

```vbscript
b = object.NoSpaceEdge
object.NoSpaceEdge = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.General.NoSpaceEdge = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
