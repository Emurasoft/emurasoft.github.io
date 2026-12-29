# Remove 方法 (KeyboardList 集合)

移除快速鍵。

### \[JavaScript\]

```javascript
list.Remove( Index );
```

### \[VBScript\]

```vbscript
list.Remove Index
```

## 參數

`Index`

指定以 1 為基準的整數為項目的索引。

## 範例

### \[JavaScript\]

以下範例會移除快速鍵 Ctrl+Shift+F11。移除項目時，後面項目的編號會變更，因此迴圈從結尾開始。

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

## 版本

支援 EmEditor 7.00 或之後的版本。
