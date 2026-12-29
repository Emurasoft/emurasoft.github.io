# Name プロパティ (FontItem オブジェクト)

「Consolas」など、フォントの名前を指定します。

### \[JavaScript\]

```javascript
s = item.Name;
item.Name = s;
```

### \[VBScript\]

```vbscript
s = item.Name
item.Name = s
```

## 例

### \[JavaScript\]

次の例では、標準フォントを変更します。

```javascript
cfg = document.Config;
item = cfg.Font.DisplayList.Item( eeFontNormal );
item.Name = "Consolas";
item.Size = 11;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
