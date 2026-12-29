# Key プロパティ (KeyboardItem オブジェクト)

キーを仮想キー コードまたは文字コードで指定します。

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

## 解説

ほとんどのショートカット キーでは、[仮想キー コード](https://learn.microsoft.com/en-us/windows/win32/inputdev/virtual-key-codes)を使用します。たとえば、F1 は 0x70、A は 0x41、1 は 0x31 です。この場合、[`Flags` プロパティ](flags)には eeVirtualKey が含まれます。

## 例

### \[JavaScript\]

次の例では、F5 キーに割り当てられているコマンドを調べます。0x74 は F5 の仮想キー コードです。

```javascript
list = document.Config.Keyboard.List;
for( i = 1; i <= list.Count; i++ ) {
	item = list.Item( i );
	if( item.Key == 0x74 && item.Flags == eeVirtualKey ) {
		alert( item.Command );
	}
}
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
