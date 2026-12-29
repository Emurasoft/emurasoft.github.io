# Italic プロパティ (FontItem オブジェクト)

フォントを斜体にするかどうかを指定します。

### \[JavaScript\]

```javascript
b = item.Italic;
item.Italic = b;
```

### \[VBScript\]

```vbscript
b = item.Italic
item.Italic = b
```

## 例

### \[JavaScript\]

次の例では、標準フォントを斜体でないフォントにします。

```javascript
cfg = document.Config;
cfg.Font.DisplayList.Item( eeFontNormal ).Italic = false;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
