# Bold プロパティ (FontItem オブジェクト)

フォントを太字にするかどうかを指定します。

### \[JavaScript\]

```javascript
b = item.Bold;
item.Bold = b;
```

### \[VBScript\]

```vbscript
b = item.Bold
item.Bold = b
```

## 例

### \[JavaScript\]

次の例では、標準フォントを太字にします。

```javascript
cfg = document.Config;
cfg.Font.DisplayList.Item( eeFontNormal ).Bold = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
