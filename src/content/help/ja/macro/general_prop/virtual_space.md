# VirtualSpace プロパティ (GeneralProp オブジェクト)

カーソルを行末より右に移動できるようにするかどうかを指定します。構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の \[フリー カーソル モード\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.VirtualSpace;
object.VirtualSpace = b;
```

### \[VBScript\]

```vbscript
b = object.VirtualSpace
object.VirtualSpace = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.General.VirtualSpace = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
