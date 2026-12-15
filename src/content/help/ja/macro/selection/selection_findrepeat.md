# FindRepeat メソッド (Selection オブジェクト)

前回検索した文字列を再度検索します。

### \[JavaScript\]

```javascript
bFound = document.selection.FindRepeat( nFlags );
```

### \[VBScript\]

```vbscript
bFound = document.selection.FindRepeat( nFlags )
```

## 引数

`nFlags`

次の値の組み合わせを指定します。

|     |     |
| --- | --- |
| eeFindRepeatNext | カーソル位置から下方向に検索します。 |
| eeFindRepeatPrevious | カーソル位置から上方向に検索します。 |
| eeFindRepeatWord | 選択範囲が空の場合、カーソル位置の単語を検索します。 |

## 戻り値

文字列が見つかった場合は true を、見つからない場合は false を返します。

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
