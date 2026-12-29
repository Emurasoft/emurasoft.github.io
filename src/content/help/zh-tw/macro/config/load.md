# Load 方法 (Config 物件)

讀取組態已儲存的設定，並捨棄未儲存的變更。

### \[JavaScript\]

```javascript
object.Load( [ strName ] );
```

### \[VBScript\]

```vbscript
object.Load [ strName ]
```

## 參數

`strName`

選用。指定要被載入的組態名稱。如果指定，此物件的名稱會變更為 `strName`。如果省略，名稱將不會更改。

## 範例

### \[JavaScript\]

以下範例會重新讀取已儲存的設定，並取消未儲存的變更。

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 2;
cfg.Load();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
