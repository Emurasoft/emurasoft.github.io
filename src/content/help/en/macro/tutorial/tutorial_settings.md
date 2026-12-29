# Read and Change Settings (Tutorial)

## The Settings of a Configuration

The [`Config` object](../config/index) has the settings of [Configuration Properties](../../dlg/properties/index). This macro changes the tab size of the current configuration, and saves the configuration:

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 2;
cfg.Indent.InsertSpaces = true;
cfg.Save();
```

The page [All Settings of a Configuration](../config/settings_list) shows the property for each setting.

This macro changes all configurations:

```javascript
cfgs = editor.Configs;
for( i = 1; i <= cfgs.Count; i++ ) {
	cfg = cfgs.Item( i );
	cfg.Indent.TabColumns = 2;
	cfg.Save();
}
```

Before you change all configurations, save your settings with the [**Import and Export** command](../../howto/customize/config_backup).

To change the configuration of the current document, write its name:

```javascript
document.ConfigName = "JavaScript";
```

## Values of Your Own

A macro can keep values for its next run. Use `eeRegEmEditorUsers` and a name for your macro:

```javascript
n = editor.GetProfileInt( eeRegEmEditorUsers, "MyMacro", "Count", 0 );
n++;
editor.WriteProfileInt( eeRegEmEditorUsers, "MyMacro", "Count", n );
status = "Run " + n + " times";
```

For text, use the [`GetProfileString`](../editor/getprofilestring) and [`WriteProfileString`](../editor/writeprofilestring) methods.
