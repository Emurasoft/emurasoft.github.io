# ショートカット キーを調べる、割り当てる (チュートリアル)

ショートカット キーは、構成ごとに設定されています。1 つのショートカット キーは、キー、同時に押すキー、コマンドの番号で構成されます。コマンドの番号を調べるには、[EmEditor のコマンドを実行する (チュートリアル)](tutorial_command)を参照してください。

## ショートカット キーを割り当てるには

次のマクロは、すべての構成で、[\[すべて保存\] コマンド](../../cmd/file/file_save_all)に Ctrl+Alt+S を割り当てます。

```javascript
cfgs = editor.Configs;
for( i = 1; i <= cfgs.Count; i++ ) {
	cfg = cfgs.Item( i );
	cfg.Keyboard.List.Add( "S".charCodeAt( 0 ), eeVirtualKey | eeCtrl | eeAlt, 4101 );
	cfg.Save();
}
```

英字と数字の仮想キー コードは、大文字の文字コードと同じです。F1 は 0x70、F12 は 0x7B です。

## キーに割り当てられているコマンドを調べるには

```javascript
key = "S".charCodeAt( 0 );
flags = eeVirtualKey | eeCtrl;
list = document.Config.Keyboard.List;
for( i = 1; i <= list.Count; i++ ) {
	if( list.Item( i ).Key == key && list.Item( i ).Flags == flags ) {
		alert( "コマンド " + list.Item( i ).Command );
	}
}
```

ほかのコマンドで使用されている可能性のあるキーを割り当てる場合は、先にこのマクロを実行してください。

## ショートカット キーを別の構成にコピーするには

次のマクロは、現在の構成のショートカット キーを Text の構成に追加します。Text の構成に元からあったショートカット キーは削除します。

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

## マクロにショートカット キーを割り当てるには

この場合、マクロを書く必要はありません。実行するマクロを \[マイ マクロ\] に追加し、[ショートカット キーを割り当てます](../../howto/customize/usage_keyboard)。

## 関連項目

- [すべてのショートカット キー](../../cmd/all_keyboard_shortcuts)
- [設定をバックアップ、移行、リセットするには](../../howto/customize/config_backup)
