# RegExp 屬性 (IndentProp 物件)

指定 [`Begin`](begin)、[`End`](end) 和 [`EndOfStatement`](end_of_statement) 屬性是否為規則運算式。與 [**Tab/縮排** 對話方塊](../../dlg/properties/general/indent/index) 上的 **使用規則運算式** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.RegExp;
object.RegExp = b;
```

### \[VBScript\]

```vbscript
b = object.RegExp
object.RegExp = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Indent.RegExp = false;
cfg.Save();
```

## 版本

支援 EmEditor 9.00 或之後的版本。
