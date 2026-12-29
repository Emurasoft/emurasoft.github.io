# Item プロパティ (KeyboardList コレクション)

指定したインデックスの [KeyboardItem オブジェクト](../keyboard_item/index) を取得します。

### \[JavaScript\]

```javascript
item = list.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = list.Item( Index )
```

## パラメーター

`Index`

アイテムのインデックスを 1 から始まる整数として指定します。

## 例

### \[JavaScript\]

次の例では、\[上書き保存\] コマンドに割り当てられているショートカット キーの数を表示します。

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

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
