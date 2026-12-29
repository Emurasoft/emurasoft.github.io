# IndentColumns 屬性 (IndentProp 物件)

指定一層縮排的寬度，以字元數為單位。與 [**Tab/縮排** 對話方塊](../../dlg/properties/general/indent/index) 上的 **縮排間距** 文字方塊相對應。

### \[JavaScript\]

```javascript
n = object.IndentColumns;
object.IndentColumns = n;
```

### \[VBScript\]

```vbscript
n = object.IndentColumns
object.IndentColumns = n
```

## 備註

值可以是 1 到 255。如果值超出此範圍，會出現錯誤。

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Indent.IndentColumns = 4;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
