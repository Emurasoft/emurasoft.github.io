# Remove メソッド (KeyboardList コレクション)

ショートカット キーを削除します。

### \[JavaScript\]

```javascript
list.Remove( Index );
```

### \[VBScript\]

```vbscript
list.Remove Index
```

## パラメーター

`Index`

アイテムのインデックスを １ から始まる整数として指定します。

## 例

### \[JavaScript\]

次の例では、ショートカット キー Ctrl+Shift+F11 を削除します。項目を削除すると、それより後の項目の番号が変わるため、最後の項目から順に処理します。

```javascript
cfg = document.Config;
list = cfg.Keyboard.List;
for( i = list.Count; i >= 1; i-- ) {
	item = list.Item( i );
	if( item.Key == 0x7A && item.Flags == ( eeVirtualKey | eeCtrl | eeShift ) ) {
		list.Remove( i );
	}
}
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
