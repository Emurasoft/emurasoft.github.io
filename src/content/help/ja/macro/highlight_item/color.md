# Color プロパティ (HighlightItem オブジェクト)

オブジェクトの色を指定します。

### \[JavaScript\]

```javascript
n = item.Color;
item.Color = n;
```

### \[VBScript\]

```vbscript
n = item.Color
item.Color = n
```

## 注意

値は次の値のいずれかである必要があります。

|     |     |
| --- | --- |
| -1 | なし |
| 0 から 9 | 強調文字列(1) から 強調文字列(10) |
| 10 | 比較 \- 変更行 |
| 11 | 比較 \- 変更文字 |
| 12 | 比較 \- 追加 |
| 13 | 比較 \- 削除 |
| 14 | 比較 \- 空白 |

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
