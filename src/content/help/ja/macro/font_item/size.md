# Size プロパティ (FontItem オブジェクト)

フォントのサイズをポイント単位で指定します。10.5 のように、0.5 ポイント刻みでも指定できます。

### \[JavaScript\]

```javascript
n = item.Size;
item.Size = n;
```

### \[VBScript\]

```vbscript
n = item.Size
item.Size = n
```

## 例

### \[JavaScript\]

次の例では、標準フォントを 2 ポイント大きくします。

```javascript
cfg = document.Config;
ft = cfg.Font.DisplayList.Item( eeFontNormal );
ft.Size = ft.Size + 2;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
