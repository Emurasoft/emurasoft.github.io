# Type 屬性 (LanguageServerProp 物件)

指定 EmEditor 使用的語言伺服器。與**文件類型**下拉清單方塊相對應，該清單方塊在組態屬性對話方塊中的[**語言伺服器**頁面](../../dlg/properties/language_server/index)上。

### \[JavaScript\]

```javascript
type = object.Type;
object.Type = type;
```

### \[VBScript\]

```vbscript
type = object.Type
object.Type = type
```

## 備註

Type 屬性應該是以下值之一。

|     |     |
| --- | --- |
| eeTypeCSS | CSS |
| eeTypeCpp | C++ |
| eeTypeHTML | HTML |
| eeTypeJS | JavaScript |
| eeTypeJSON | JSON |
| eeTypePerl | Perl |
| eeTypePython | Python |

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.LanguageServer.Type = eeTypeJS;
cfg.Save();
```

## 版本

支援 EmEditor Professional 版 23.0 或之後的版本。
