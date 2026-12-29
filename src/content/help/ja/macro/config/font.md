# Font プロパティ (Config オブジェクト)

[FontPtop オブジェクト](../font_prop/index) を取得します。

### \[JavaScript\]

```javascript
obj = object.Font;
```

### \[VBScript\]

```vbscript
Set obj = object.Font
```

## 例

### \[JavaScript\]

次の例では、標準フォントのサイズを変更します。

```javascript
cfg = document.Config;
cfg.Font.DisplayList.Item( eeFontNormal ).Size = 12;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
