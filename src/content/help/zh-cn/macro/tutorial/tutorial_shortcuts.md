# 列出和分配快捷键 (教程)

每个配置都有自己的快捷键。一个快捷键由按键、需要按住的键和命令的 ID 组成。要查找命令的 ID，请参阅[运行 EmEditor 的命令 (教程)](tutorial_command)。

## 分配快捷键

下面的宏在所有配置中将 Ctrl+Alt+S 分配给 [**全部保存** 命令](../../cmd/file/file_save_all)：

```javascript
cfgs = editor.Configs;
for( i = 1; i <= cfgs.Count; i++ ) {
	cfg = cfgs.Item( i );
	cfg.Keyboard.List.Add( "S".charCodeAt( 0 ), eeVirtualKey | eeCtrl | eeAlt, 4101 );
	cfg.Save();
}
```

字母和数字的虚拟键码就是其大写字符的代码。F1 是 0x70，F12 是 0x7B。

## 查看按键的功能

```javascript
key = "S".charCodeAt( 0 );
flags = eeVirtualKey | eeCtrl;
list = document.Config.Keyboard.List;
for( i = 1; i <= list.Count; i++ ) {
	if( list.Item( i ).Key == key && list.Item( i ).Flags == flags ) {
		alert( "命令 " + list.Item( i ).Command );
	}
}
```

如果某个按键可能已被其他命令使用，请在分配之前运行此宏。

## 将快捷键复制到其他配置

下面的宏将当前配置的快捷键添加到 Text 配置，并删除该配置原有的快捷键：

```javascript
source = document.Config.Keyboard.List;
cfgs = editor.Configs;
for( i = 1; i <= cfgs.Count; i++ ) {
	cfg = cfgs.Item( i );
	if( cfg.Name == "Text" && cfg.Name != document.ConfigName ) {
		for( j = cfg.Keyboard.List.Count; j >= 1; j-- ) {
			cfg.Keyboard.List.Remove( j );
		}
		for( j = 1; j <= source.Count; j++ ) {
			item = source.Item( j );
			cfg.Keyboard.List.Add( item.Key, item.Flags, item.Command );
		}
		cfg.Save();
	}
}
```

## 宏的快捷键

这不需要使用宏。请将你的宏添加到 **我的宏**，然后为其[分配快捷键](../../howto/customize/usage_keyboard)。

## 另请参阅

- [所有键盘快捷键](../../cmd/all_keyboard_shortcuts)
- [备份、迁移或重置设置](../../howto/customize/config_backup)
