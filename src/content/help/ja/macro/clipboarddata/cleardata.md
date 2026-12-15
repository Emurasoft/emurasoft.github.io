# clearData メソッド (clipboardData オブジェクト)

クリップボードを空にします。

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

空にするクリップボードのフォーマットを文字列で指定します。次の文字列を指定することができます。空の文字列を指定するか、または省略した場合は、テキストを含むすべてのフォーマットを消去します。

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
