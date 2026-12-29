# 读取和更改设置 (教程)

## 配置的设置

[`Config` 对象](../config/index)包含[配置属性](../../dlg/properties/index)中的设置。下面的宏更改当前配置的制表符大小，并保存该配置：

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 2;
cfg.Indent.InsertSpaces = true;
cfg.Save();
```

[配置的所有设置](../config/settings_list)页面列出了每项设置对应的属性。

下面的宏更改所有配置：

```javascript
cfgs = editor.Configs;
for( i = 1; i <= cfgs.Count; i++ ) {
	cfg = cfgs.Item( i );
	cfg.Indent.TabColumns = 2;
	cfg.Save();
}
```

更改所有配置之前，请使用 [**导入和导出** 命令](../../howto/customize/config_backup)保存你的设置。

要更改当前文档使用的配置，请写上配置的名称：

```javascript
document.ConfigName = "JavaScript";
```

## 你自己的值

宏可以保存一些值，供下次运行时使用。请使用 `eeRegEmEditorUsers`，并为你的宏指定一个名称：

```javascript
n = editor.GetProfileInt( eeRegEmEditorUsers, "MyMacro", "Count", 0 );
n++;
editor.WriteProfileInt( eeRegEmEditorUsers, "MyMacro", "Count", n );
status = "已运行 " + n + " 次";
```

对于文本，请使用 [`GetProfileString`](../editor/getprofilestring) 和 [`WriteProfileString`](../editor/writeprofilestring) 方法。
