# List and Assign Shortcut Keys (Tutorial)

Each configuration has its own shortcut keys. A shortcut key has a key, the keys to hold down, and the number of a command. To find the number of a command, see [Run a Command of EmEditor (Tutorial)](tutorial_command).

## To Assign a Shortcut Key

This macro assigns Ctrl+Alt+S to the [**Save All** command](../../cmd/file/file_save_all) in all configurations:

```javascript
cfgs = editor.Configs;
for( i = 1; i <= cfgs.Count; i++ ) {
	cfg = cfgs.Item( i );
	cfg.Keyboard.List.Add( "S".charCodeAt( 0 ), eeVirtualKey | eeCtrl | eeAlt, 4101 );
	cfg.Save();
}
```

For letters and digits, the virtual-key code is the code of the character. Use the upper case letter. F1 is 0x70, and F12 is 0x7B.

## To See What a Key Does

```javascript
key = "S".charCodeAt( 0 );
flags = eeVirtualKey | eeCtrl;
list = document.Config.Keyboard.List;
for( i = 1; i <= list.Count; i++ ) {
	if( list.Item( i ).Key == key && list.Item( i ).Flags == flags ) {
		alert( "Command " + list.Item( i ).Command );
	}
}
```

Run it before you assign a key that another command may use.

## To Copy the Shortcut Keys to Another Configuration

This macro adds the shortcut keys of the current configuration to the Text configuration, and removes the ones that it had:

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

## A Shortcut Key for a Macro

You do not need a macro for this. Add your macro to **My Macros**, and [assign a shortcut key](../../howto/customize/usage_keyboard) to it.

## See Also

- [All Keyboard Shortcuts](../../cmd/all_keyboard_shortcuts)
- [To Back Up, Move, or Reset the Settings](../../howto/customize/config_backup)
