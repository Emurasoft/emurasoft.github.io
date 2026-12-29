# Item 屬性 (KeyboardList 集合)

為指定索引檢索 [KeyboardItem 物件](../keyboard_item/index)。

### \[JavaScript\]

```javascript
item = list.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = list.Item( Index )
```

## 參數

`Index`

指定以 1 為基準的整數為項目的索引。

## 範例

### \[JavaScript\]

以下範例會顯示指派給「儲存」命令的快速鍵數目。

```javascript
list = document.Config.Keyboard.List;
n = 0;
for( i = 1; i <= list.Count; i++ ) {
	if( list.Item( i ).Command == 4099 ) {
		n++;
	}
}
alert( n );
```

## 版本

支援 EmEditor 7.00 或之後的版本。
