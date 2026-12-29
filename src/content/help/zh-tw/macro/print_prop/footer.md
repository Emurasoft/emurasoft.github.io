# Footer 屬性 (PrintProp 物件)

指定每個列印頁面底端的文字。與組態屬性中 [**列印** 頁面](../../dlg/properties/print/index) 上的 **頁尾** 文字方塊相對應。

### \[JavaScript\]

```javascript
s = object.Footer;
object.Footer = s;
```

### \[VBScript\]

```vbscript
s = object.Footer
object.Footer = s
```

## 備註

字串最多可以有 115 個字元。

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Print.Footer = "&cPage &p of &a";
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
