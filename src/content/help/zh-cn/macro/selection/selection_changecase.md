# ChangeCase 方法 (Selection 对象)

变更所所选的文本的大小写。

### \[JavaScript\]

```javascript
document.selection.ChangeCase( nFlags );
```

### \[VBScript\]

```vbscript
document.selection.ChangeCase nFlags
```

## 参数

`nFlags`

指定下列值之一:

|     |     |
| --- | --- |
| eeCaseLowerCase | 把大写字母转换成小写字母。 |
| eeCaseUpperCase | 把小写字母转换成大写字母。 |
| eeCaseCapitalize | 大写每一个单词的第一个字母（EmEditor 4.10 或之后的版本）。 |

## 示例

### \[JavaScript\]

下面的示例将文档中每个单词的首字母转换为大写。

```javascript
document.selection.SelectAll();
document.selection.ChangeCase( eeCaseCapitalize );
```

## 版本

支持 EmEditor 4.00 或之后的版本。
