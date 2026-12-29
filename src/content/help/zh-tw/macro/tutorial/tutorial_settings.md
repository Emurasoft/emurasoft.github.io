# 讀取和變更設定 (教學)

## 組態的設定

[`Config` 物件](../config/index)包含[組態屬性](../../dlg/properties/index)的設定。此巨集會變更目前組態的 Tab 大小，並儲存該組態：

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 2;
cfg.Indent.InsertSpaces = true;
cfg.Save();
```

[組態的所有設定](../config/settings_list)頁面會顯示各項設定的屬性。

此巨集會變更所有組態：

```javascript
cfgs = editor.Configs;
for( i = 1; i <= cfgs.Count; i++ ) {
	cfg = cfgs.Item( i );
	cfg.Indent.TabColumns = 2;
	cfg.Save();
}
```

變更所有組態之前，請使用 [**匯入匯出** 命令](../../howto/customize/config_backup)儲存您的設定。

若要變更目前文件所使用的組態，請寫上組態的名稱：

```javascript
document.ConfigName = "JavaScript";
```

## 您自己的值

巨集可以保留值，供下次執行時使用。請使用 `eeRegEmEditorUsers` 和您的巨集名稱：

```javascript
n = editor.GetProfileInt( eeRegEmEditorUsers, "MyMacro", "Count", 0 );
n++;
editor.WriteProfileInt( eeRegEmEditorUsers, "MyMacro", "Count", n );
status = "已執行 " + n + " 次";
```

如果是文字，請使用 [`GetProfileString`](../editor/getprofilestring) 和 [`WriteProfileString`](../editor/writeprofilestring) 方法。
