# FindRepeat 方法 (Selection 对象)

对同一个字符串重复上一次搜索。

### \[JavaScript\]

```javascript
bFound = document.selection.FindRepeat( nFlags );
```

### \[VBScript\]

```vbscript
bFound = document.selection.FindRepeat( nFlags )
```

## 参数

`nFlags`

指定一个下列值的组合:

|     |     |
| --- | --- |
| eeFindRepeatNext | 从光标处往下搜索字符串。 |
| eeFindRepeatPrevious | 从光标处往上搜索字符串。 |
| eeFindRepeatWord | 搜索光标处的单词如果选定内容为空的话。 |

## 返回值

如果找到字符串，则返回 true，否则返回 false。

## 备注

如果光标位于单词的开头，eeFindRepeatWord 会先找到光标处的单词。要转到下一个，请在调用此方法之前选择该单词。

到达文档末尾时，会出现一条消息，询问是否从开头继续。要在查找时不显示此消息，请使用带 eeFindReplaceQuiet 的 [`Find` 方法](selection_find)。

## 示例

### \[JavaScript\]

下面的示例转到光标处的单词在文档中下一次出现的位置。

```javascript
document.selection.SelectWord();
document.selection.FindRepeat( eeFindRepeatNext | eeFindRepeatWord );
```

## 版本

支持 EmEditor 4.00 或之后的版本。
