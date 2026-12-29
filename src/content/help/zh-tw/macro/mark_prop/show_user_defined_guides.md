# ShowUserDefinedGuides 屬性 (MarkProp 物件)

指定是否顯示您定義的垂直線。與組態屬性中 [**段落標記** 頁面](../../dlg/properties/marks/index) 上的 **顯示使用者定義的輔助線** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.ShowUserDefinedGuides;
object.ShowUserDefinedGuides = b;
```

### \[VBScript\]

```vbscript
b = object.ShowUserDefinedGuides
object.ShowUserDefinedGuides = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Mark.ShowUserDefinedGuides = true;
cfg.Save();
```

## 版本

支援 EmEditor 14.2.0 或之後的版本。
