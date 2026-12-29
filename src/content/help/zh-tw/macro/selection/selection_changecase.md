# ChangeCase 方法 (Selection 物件)

變更所選取的文字的大小寫。

### \[JavaScript\]

```javascript
document.selection.ChangeCase( nFlags );
```

### \[VBScript\]

```vbscript
document.selection.ChangeCase nFlags
```

## 參數

`nFlags`

指定下列值之一:

|     |     |
| --- | --- |
| eeCaseLowerCase | 把大寫字母轉換成小寫字母。 |
| eeCaseUpperCase | 把小寫字母轉換成大寫字母。 |
| eeCaseCapitalize | 大寫每一個單字的第一個字母 (EmEditor 4.10 或之後的版本) 。 |

## 範例

### \[JavaScript\]

以下範例會將文件中每個單字的第一個字母變更為大寫。

```javascript
document.selection.SelectAll();
document.selection.ChangeCase( eeCaseCapitalize );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
