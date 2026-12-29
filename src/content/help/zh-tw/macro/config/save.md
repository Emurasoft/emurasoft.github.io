# Save 方法 (Config 物件)

儲存組態的變更。

### \[JavaScript\]

```javascript
object.Save( [ strName ] );
```

### \[VBScript\]

```vbscript
object.Save [ strName ]
```

## 參數

`strName`

選用。指定要儲存的組態名稱。如果省略，名稱將不會更改。

## 備註

如果不呼叫此方法，變更會在巨集結束時遺失。請將物件保留在變數中，例如 `cfg = document.Config;`，因為 `document.Config` 每次都會讀取已儲存的設定。

## 範例

### \[JavaScript\]

以下範例會在目前的組態中顯示 Tab，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Mark.ShowTabs = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
