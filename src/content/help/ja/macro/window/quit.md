# Quit メソッド (Window オブジェクト)

マクロの実行を停止します。

### \[JavaScript\]

```javascript
Quit();
```

### \[VBScript\]

```vbscript
Quit
```

## 例

### \[JavaScript\]

次の例では、何も選択されていない場合にマクロを終了します。

```javascript
if( document.selection.IsEmpty ) {
	Quit();
}
alert( document.selection.Text );
```

## バージョン

EmEditor Professional Version 5.00 以上で利用できます。
