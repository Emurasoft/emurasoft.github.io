# 比较文档 (教程)

[`Compare` 方法](../editor/compare)比较两个打开的文档。必须启用标签页。`":1"` 是群组中的第一个文档，`":2"` 是第二个文档：

```javascript
n = editor.Compare( eeCompareQuality3 | eeCompareTileVert | eeCompareQuiet, ":1", ":2" );
if( n == eeMatched ) {
	alert( "两个文档完全相同。" );
}
```

如果两个文档不同，EmEditor 会将它们并排显示，并用颜色标出差异。你也可以写上文档的名称，例如 `"old.txt"`。使用 `eeCompareQuiet` 时，EmEditor 不会显示自己的消息。

## 比较两个文件

下面的宏打开两个文件并进行比较，同时忽略行末的空格：

```javascript
editor.OpenFile( "C:\\Test\\old.txt", 0, eeOpenAllowNewWindow );
editor.OpenFile( "C:\\Test\\new.txt", 0, eeOpenAllowNewWindow );
editor.Compare( eeCompareQuality3 | eeCompareTileVert | eeIgnoreTrailingSpaces, "C:\\Test\\old.txt", "C:\\Test\\new.txt" );
```

如果两个文档只在被忽略的地方有差异，`Compare` 会返回 `eeMatchedIgnored`，而不是 `eeMatched`。

## 只查看两个文档是否相同

使用 `eeCompareQuick` 时，EmEditor 不会显示差异：

```javascript
n = editor.Compare( eeCompareQuick | eeCompareQuiet, ":1", ":2" );
alert( n == eeMatched ? "相同" : "不同" );
```

## 保存报告

下面的宏只保存有差异的行，然后结束比较：

```javascript
editor.Compare( eeCompareQuality3 | eeCompareGenerateReport | eeCompareReportDiffOnly | eeCompareResetAfter, ":1", ":2", "C:\\Test\\report.txt" );
```

## 结束比较

```javascript
editor.Compare( eeCompareReset, ":1", ":2" );
```

## 另请参阅

- [比较两个文档](../../howto/edit/edit_compare)
- [处理所有打开的文档 (教程)](tutorial_documents)
