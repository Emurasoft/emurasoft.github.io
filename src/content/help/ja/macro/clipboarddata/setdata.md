# setData メソッド (clipboardData オブジェクト)

クリップボードに指定するデータを設定します。

### \[JavaScript\]

```javascript
bSuccess = clipboardData.setData( sDataFormat, sData, iPos );
```

### \[VBScript\]

```vbscript
bSuccess = clipboardData.setData( sDataFormat, sData, iPos )
```

## パラメーター

`sDataFormat`

設定するクリップボードのフォーマットを文字列で指定します。次の文字列を指定することができます。

|     |     |
| --- | --- |
| Text | テキストのフォーマットを指定します。 |
| LineText | 行テキストのフォーマットを指定します。 |
| BoxText | 箱型テキストのフォーマットを指定します。 |
| Cell | セルのフォーマットを指定します。 |

`sData`

設定するテキストのデータを文字列で指定します。

`iPos`

任意指定。古いクリップボードのデータを設定したい場合は、クリップボード履歴の位置を指定します。データはこの位置に挿入され、それより古いデータは次の位置に移動します。これに 0 を指定するか、または省略すると、データは現在のデータになります。

## 例

### \[JavaScript\]

```javascript
clipboardData.setData("Text", "Hello!");
```

### \[VBScript\]

```vbscript
clipboardData.setData "Text", "Hello!"
```

## バージョン

EmEditor Professional Version 5.00 以上で利用できます。
