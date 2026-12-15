# GetCharType メソッド (Editor オブジェクト)

指定した文字の種類を取得します。

### \[JavaScript\]

```javascript
nType = editor.GetCharType( strChar );
```

### \[VBScript\]

```vbscript
nType = editor.GetCharType( strChar )
```

## パラメーター

`strChar`

文字を指定します。文字列に 2 文字以上含まれている場合は、最初の文字だけが調べられます。

## 戻り値

次のいずれかの値を返します。

|     |     |
| --- | --- |
| 0 | 文字列が空です。 |
| 1 | 半角スペース。 |
| 2 | 半角記号。 |
| 3 | 半角英数字、または単語の文字として指定された文字。 |
| 4 | 半角カタカナ。 |
| 5 | 半角カタカナ記号。 |
| 6 | 全角スペース。 |
| 7 | 全角記号。 |
| 8 | 全角英数字。 |
| 9 | ひらがな。 |
| 10 | 全角カタカナ。 |
| 11 | 漢字、およびその他の全角文字。 |
| 12 | 全角かな記号。 |
| 15 | ハングル。 |

## 例

### \[JavaScript\]

```javascript
alert( editor.GetCharType( "A" ) );  // 3
```

### \[VBScript\]

```vbscript
alert editor.GetCharType( "A" )  ' 3
```

## バージョン

EmEditor Professional Version 19.1 以上で利用できます。
