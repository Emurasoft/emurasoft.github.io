# URLCharacters 屬性 (LinkProp 物件)

指定網址和電子郵件地址可以包含的字元。與組態屬性中 [**連結** 頁面](../../dlg/properties/link/index) 上的 **識別這些字元** 文字方塊相對應。

### \[JavaScript\]

```javascript
s = object.URLCharacters;
object.URLCharacters = s;
```

### \[VBScript\]

```vbscript
s = object.URLCharacters
object.URLCharacters = s
```

## 備註

只會使用 ASCII 字元 (U+0001 到 U+007F)；其他字元會被忽略。檢索到的字串也包括 [URLCharactersNotEnd](url_characters_not_end) 屬性的字元。設定此屬性時，如果某個字元已不在此屬性中，該字元會從 URLCharactersNotEnd 中移除，因此請在設定 URLCharactersNotEnd 之前設定此屬性。

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Link.URLCharacters = cfg.Link.URLCharacters + "|";
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
