# 列出和指派快速鍵 (教學)

每個組態都有自己的快速鍵。快速鍵由按鍵、要同時按住的按鍵，以及命令的編號組成。若要尋找命令的編號，請參閱[執行 EmEditor 的命令 (教學)](tutorial_command)。

## 指派快速鍵

此巨集會在所有組態中將 Ctrl+Alt+S 指派給 [**全部儲存** 命令](../../cmd/file/file_save_all)：

```javascript
cfgs = editor.Configs;
for( i = 1; i <= cfgs.Count; i++ ) {
	cfg = cfgs.Item( i );
	cfg.Keyboard.List.Add( "S".charCodeAt( 0 ), eeVirtualKey | eeCtrl | eeAlt, 4101 );
	cfg.Save();
}
```

字母和數字的虛擬按鍵碼就是大寫字元的字碼。F1 是 0x70，F12 是 0x7B。

## 查看按鍵的功能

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

如果要指派的按鍵可能已由其他命令使用，請先執行此巨集。

## 將快速鍵複製到其他組態

此巨集會將目前組態的快速鍵新增到 Text 組態，並移除 Text 組態原有的快速鍵：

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

## 巨集的快速鍵

這項工作不需要巨集。請將您的巨集新增到 **我的巨集**，並為其[指派快速鍵](../../howto/customize/usage_keyboard)。

## 另請參閱

- [所有鍵盤快速鍵](../../cmd/all_keyboard_shortcuts)
- [備份、移轉或重設設定](../../howto/customize/config_backup)
