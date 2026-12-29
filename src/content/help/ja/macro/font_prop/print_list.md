# PrintList プロパティ (FontProp オブジェクト)

印刷用フォントの [FontList コレクション](../font_list/index) を取得します。

### \[JavaScript\]

```javascript
list = object.PrintList;
```

### \[VBScript\]

```vbscript
Set list = object.PrintList
```

## 例

### \[JavaScript\]

次の例では、印刷に別のフォントを使用します。

```javascript
cfg = document.Config;
cfg.Font.SameFontPrint = false;
cfg.Font.PrintList.Item( eeFontNormal ).Name = "Courier New";
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
