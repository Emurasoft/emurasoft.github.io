# clearData メソッド (clipboardData オブジェクト)

クリップボードから指定したデータ形式、または利用可能なすべてのデータ形式を削除します。

### \[JavaScript\]

```javascript
clipboardData.clearData( [ sDataFormat, [ iPos ] ] );
```

### \[VBScript\]

```vbscript
clipboardData.clearData [ sDataFormat, [ iPos ] ]
```

## パラメーター

`sDataFormat`

省略可能です。次のデータ形式の値のいずれかを文字列で指定します。省略すると、利用可能なすべての形式が削除されます。

|     |     |
| --- | --- |
| Text | テキストを含むすべてのフォーマットを消去します。 |
| LineText | 行テキストのフォーマットを消去します。 |
| BoxText | 箱型テキストのフォーマットを消去します。 |

`iPos`

任意指定。古いクリップボードのデータを削除したい場合は、クリップボード履歴の位置を指定します。これに 0 を指定するか、または省略すると、現在のデータが削除されます。この位置にデータが存在しない場合はエラーが発生します。

## 例

### \[JavaScript\]

```javascript
clipboardData.clearData();
```

### \[VBScript\]

```vbscript
clipboardData.clearData
```

## バージョン

EmEditor Professional Version 5.00 以上で利用できます。
