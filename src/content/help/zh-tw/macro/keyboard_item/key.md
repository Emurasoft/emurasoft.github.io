# Key 屬性 (KeyboardItem 物件)

以虛擬按鍵碼或字元碼指定按鍵。

### \[JavaScript\]

```javascript
key = item.Key;
item.Key = key;
```

### \[VBScript\]

```vbscript
key = item.Key
item.Key = key
```

## 備註

大多數快速鍵使用[虛擬按鍵碼](https://learn.microsoft.com/en-us/windows/win32/inputdev/virtual-key-codes)，例如 F1 為 0x70，A 為 0x41，1 為 0x31。在此情況下，[`Flags` 屬性](flags)會包含 eeVirtualKey。

## 範例

### \[JavaScript\]

以下範例會尋找 F5 鍵的命令。0x74 是 F5 的虛擬按鍵碼。

```javascript
list = document.Config.Keyboard.List;
for( i = 1; i <= list.Count; i++ ) {
	item = list.Item( i );
	if( item.Key == 0x74 && item.Flags == eeVirtualKey ) {
		alert( item.Command );
	}
}
```

## 版本

支援 EmEditor 7.00 或之後的版本。
