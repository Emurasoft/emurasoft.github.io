# Compare 方法 (Editor 对象)

比较两个文档。必须启用标签页，否则会发生错误。

### \[JavaScript\]

```javascript
n = editor.Compare( nFlags, strDocument1, strDocument2[, strResultFileName] );
```

### \[VBScript\]

```vbscript
n = editor.Compare( nFlags, strDocument1, strDocument2[, strResultFileName] )
```

## 参数

`nFlags`

你可以指定以下值的组合。

|     |     |
| --- | --- |
| eeCompareGenerateReport | 生成一个报告文件。必须在 strResultFileName 中指定路径名称。 |
| eeCompareOpenReport | 打开报告文件。必须指定 eeCompareGenerateReport。 |
| eeCompareQuality1 | 搜索附近行的最快的方法。 |
| eeCompareQuality2 | 较快的方法。 |
| eeCompareQuality3 | 中等速度。 |
| eeCompareQuality4 | 较精确的方法。 |
| eeCompareQuality5 | 搜索整个文件最精确的方法（有一定的限制）。 |
| eeCompareQuick | 快速比较，不会突出显示差异。此标志不能与除 eeCompareQuiet 之外的其他选项结合使用。 |
| eeCompareQuiet | 不显示任何输出消息。 |
| eeCompareReport3Col | 使用 3 列格式输出报告。 |
| eeCompareReportDiffOnly | 仅报告不相同的行。 |
| eeCompareReset | 重置比较或同步滚动模式并清除比较结果。 |
| eeCompareResetAfter | 重置比较或同步滚动模式并在比较和报告生成后清除比较结果。另外，必须被指定 eeCompareGenerateReport。 |
| eeCompareRestorePos | 完成后恢复窗口位置。 |
| eeCompareSplitVert | 垂直分割窗口以显示文档。 |
| eeCompareSplitViewOnly | 在一个窗口中并排显示两个文档，但不进行比较。 |
| eeCompareSwitchNoWrap | 切换到不换行。 |
| eeCompareSyncCaret | 同步光标位置。 |
| eeCompareSyncScrollHorz | 同步水平滚动。 |
| eeCompareSyncScrollOnly | 显示比较文档但不用高亮显示差异。 |
| eeCompareSyncScrollVert | 同步垂直滚动。 |
| eeCompareTileHorz | 水平平铺文件。 |
| eeCompareTileVert | 垂直平铺文件。 |
| eeIgnoreCases | 忽略大小写。 |
| eeIgnoreComments | 忽略配置标记为注释的文本。 |
| eeIgnoreEmbeddedSpaces | 忽略一行中第一个和最后一个非空格字符之间的空格。 |
| eeIgnoreEncodings | 忽略编码差异。 |
| eeIgnoreLeadSpaces | 忽略一行中第一个非空格字符之前的空格。 |
| eeIgnoreNewlines | 忽略换行符的差异。 |
| eeIgnoreTrailingSpaces | 忽略一行中最后一个非空格字符后的空格。 |

`strDocument1`

指定用于标识第一个文档的字符串。该值可以是文件名，带完整路径的文件名或一个冒号 (:) 后跟当前组中的文档索引。 例如，"filename.csv"，"C:\\data\\filename.csv" (在 JavaScript 中是"C:\\\\data\\\\filename.csv")，或 ":2"。如果 strDocument1 和 strDocument2 都为空字符串，EmEditor 将选择最近使用的文档。

`strDocument2`

指定用于标识第二个文档的字符串。该值的格式与 strDocument1 相同。

`strResultFileName`

如果指定了此参数和 eeCompareGenerateReport，EmEditor 会保存比较报告到此路径，包括名称。

## 返回值

返回值是以下值之一。

|     |     |
| --- | --- |
| eeDiff | 两个文档不相同。 |
| eeMatched | 两个文档相同。 |
| eeMatchedIgnored | 除了被忽略的地方外，两个文档是相同的。 |

## 备注

如果指定忽略某些差异（例如 eeIgnoreCases），并且只存在这类差异，则返回值为 eeMatchedIgnored，而不是 eeMatched。

如果要使用返回值，而不显示 EmEditor 的消息，请在 `nFlags` 中添加 eeCompareQuiet。

## 示例

### \[JavaScript\]

下面的示例比较群组中的第一个和第二个文档。

```javascript
n = editor.Compare( eeCompareQuality3 | eeCompareTileVert | eeCompareQuiet, ":1", ":2" );
if( n == eeMatched ) {
	alert( "Identical" );
}
```

## 版本

支持 EmEditor Professional v17.7 或之后的版本。
