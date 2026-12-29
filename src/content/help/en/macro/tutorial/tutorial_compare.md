# Compare Documents (Tutorial)

The [`Compare` method](../editor/compare) compares two open documents. Tabs must be enabled. `":1"` is the first document of the group, and `":2"` is the second:

```javascript
n = editor.Compare( eeCompareQuality3 | eeCompareTileVert | eeCompareQuiet, ":1", ":2" );
if( n == eeMatched ) {
	alert( "The documents are identical." );
}
```

If the documents are different, EmEditor shows them side by side with the differences in color. You can also write the names of the documents, such as `"old.txt"`. With `eeCompareQuiet`, EmEditor does not show its own messages.

## To Compare Two Files

This macro opens two files and compares them. It ignores spaces at the end of lines:

```javascript
editor.OpenFile( "C:\\Test\\old.txt", 0, eeOpenAllowNewWindow );
editor.OpenFile( "C:\\Test\\new.txt", 0, eeOpenAllowNewWindow );
editor.Compare( eeCompareQuality3 | eeCompareTileVert | eeIgnoreTrailingSpaces, "C:\\Test\\old.txt", "C:\\Test\\new.txt" );
```

If the documents are different only in the ignored places, `Compare` returns `eeMatchedIgnored` instead of `eeMatched`.

## To Only Look Whether Two Documents Are Identical

With `eeCompareQuick`, EmEditor does not show the differences:

```javascript
n = editor.Compare( eeCompareQuick | eeCompareQuiet, ":1", ":2" );
alert( n == eeMatched ? "Identical" : "Different" );
```

## To Save a Report

This macro saves only the lines that are different, and then ends the comparison:

```javascript
editor.Compare( eeCompareQuality3 | eeCompareGenerateReport | eeCompareReportDiffOnly | eeCompareResetAfter, ":1", ":2", "C:\\Test\\report.txt" );
```

## To End the Comparison

```javascript
editor.Compare( eeCompareReset, ":1", ":2" );
```

## See Also

- [To Compare Two Documents](../../howto/edit/edit_compare)
- [Work with All Open Documents (Tutorial)](tutorial_documents)
