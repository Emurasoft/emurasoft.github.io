# InsertSpaces 屬性 (IndentProp 物件)

指定按 Tab 鍵時是否插入空格來代替 Tab。與 [**Tab/縮排** 對話方塊](../../dlg/properties/general/indent/index) 上的 **以空格取代 Tab** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.InsertSpaces;
object.InsertSpaces = b;
```

### \[VBScript\]

```vbscript
b = object.InsertSpaces
object.InsertSpaces = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Indent.InsertSpaces = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
