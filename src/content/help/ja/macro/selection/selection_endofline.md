# EndOfLine メソッド (Selection オブジェクト)

現在行の最後に移動します。

### \[JavaScript\]

```javascript
document.selection.EndOfLine( [ bExtend [, nFlags ] ] );
```

### \[VBScript\]

```vbscript
document.selection.EndOfLine [ bExtend [, nFlags ] ]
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

## 例

### \[JavaScript\]

次の例では、カーソルのある行の末尾にカンマを追加します。

```javascript
document.selection.EndOfLine( false, eeLineLogical );
document.selection.Text = ",";
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
