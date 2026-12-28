# To Jump to a Line in Another File

If a line contains a file name and a line number, EmEditor can open the file at this line. This is useful for the error messages of a compiler and for the results of [Find in Files](../search/search_grep).

1. Move the cursor to the line.
2. On the **Edit** menu, select [**Tag Jump**](../../cmd/edit/tag_jump), or press **F10** (**⌃⌘J** on a Mac).

EmEditor understands these formats:

```text
C:\Test\sample.txt(12):
C:\Test\sample.txt(12:5):
C:\Test\sample.txt:12:5: message
```

The second number is the column.

In the results of Find in Files and in the Output Bar, you can also double-click the line.

## See Also

- [To Find a String in Files](../search/search_grep)
- [To Use External Tools](../customize/tools_external)
