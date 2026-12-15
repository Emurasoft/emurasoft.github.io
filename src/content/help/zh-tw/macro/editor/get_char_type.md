# GetCharType 方法 (Editor 對象)

檢索指定字元的類型。

### \[JavaScript\]

```javascript
nType = editor.GetCharType( strChar );
```

### \[VBScript\]

```vbscript
nType = editor.GetCharType( strChar )
```

## 參數

`strChar`

指定字元。如果字串包含多個字元，則只檢查第一個字元。

## 返回值

返回下列值之一。

|     |     |
| --- | --- |
| 0 | 字串為空。 |
| 1 | 半形空格。 |
| 2 | 半形符號。 |
| 3 | 半形字母或數字，或被指定為單字字元的字元。 |
| 4 | 半形片假名。 |
| 5 | 半形片假名符號。 |
| 6 | 全形空格。 |
| 7 | 全形符號。 |
| 8 | 全形字母或數字。 |
| 9 | 平假名。 |
| 10 | 全形片假名。 |
| 11 | 漢字及其他全形字元。 |
| 12 | 全形假名符號。 |
| 15 | 韓文。 |

## 範例

### \[JavaScript\]

```javascript
alert( editor.GetCharType( "A" ) );  // 3
```

### \[VBScript\]

```vbscript
alert editor.GetCharType( "A" )  ' 3
```

## 版本

支援 EmEditor Professional v19.1 或之後的版本。
