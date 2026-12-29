# URLCharactersNotEnd 屬性 (LinkProp 物件)

指定不能作為網址或電子郵件地址結尾的字元。與組態屬性中 [**連結** 頁面](../../dlg/properties/link/index) 上的 **結尾處不允許的字元** 文字方塊相對應。

### \[JavaScript\]

```javascript
s = object.URLCharactersNotEnd;
object.URLCharactersNotEnd = s;
```

### \[VBScript\]

```vbscript
s = object.URLCharactersNotEnd
object.URLCharactersNotEnd = s
```

## 備註

只會使用 ASCII 字元 (U+0001 到 U+007F)；其他字元會被忽略。此屬性中指定的字元也會被新增到 [URLCharacters](url_characters) 屬性中。

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Link.URLCharactersNotEnd = ".,;:!?";
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
