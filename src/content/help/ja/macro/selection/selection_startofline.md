# StartOfLine メソッド (Selection オブジェクト)

カーソル位置を行の最初に移動します。

### \[JavaScript\]

```javascript
document.selection.StartOfLine( [ bExtend [, nFlags ] ]
);
```

### \[VBScript\]

```vbscript
document.selection.StartOfLine [ bExtend [, nFlags ] ]
```

## 引数

`bExtend`

省略可能。選択範囲を解除するかどうかを指定します。省略すると、選択範囲を解除して移動します。

`nFlags`

省略可能。次のうちのいずれかを指定します。

|     |     |
| --- | --- |
| eeLineView | 表示行を指定します。 |
| eeLineLogical | 論理行を指定します。 |
| eeLineHomeText | 行頭またはテキスト開始位置へ移動します。 |

## 例

### \[JavaScript\]

次の例では、カーソルのある行の文字列の前に「// 」を挿入します。

```javascript
document.selection.StartOfLine( false, eeLineLogical | eeLineHomeText );
document.selection.Text = "// ";
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
