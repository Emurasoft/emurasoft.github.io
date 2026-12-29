# Flags プロパティ (KeyboardItem オブジェクト)

Ctrl や Shift など、同時に押すキーと、`Key` が仮想キー コードかどうかを指定します。

### \[JavaScript\]

```javascript
n = item.Flags;
item.Flags = n;
```

### \[VBScript\]

```vbscript
n = item.Flags
item.Flags = n
```

## パラメーター

`n`

次の値から選択します。

|     |     |
| --- | --- |
| eeVirtualKey | オブジェクトの Key プロパティは、仮想キー コードであることを示します。このフラグが指定されていない場合、Key プロパティは文字コードを示すことになります。 |
| eeShift | SHIFT キーを押しながら、指定するキーを押すことを示します。 |
| eeCtrl | CTRL キーを押しながら、指定するキーを押すことを示します。 |
| eeAlt | ALT キーを押しながら、指定するキーを押すことを示します。 |

## 例

### \[JavaScript\]

次の例では、Alt キーを使用するショートカット キーの数を表示します。

```javascript
list = document.Config.Keyboard.List;
n = 0;
for( i = 1; i <= list.Count; i++ ) {
	if( list.Item( i ).Flags & eeAlt ) {
		n++;
	}
}
alert( n );
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
