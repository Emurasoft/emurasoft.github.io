# Make a Macro Faster (Tutorial)

Each change of the document takes time, because EmEditor draws the window, and remembers the change for **Undo**. A macro is fast if it changes the document only a few times.

These are the times to put "- " before each of 20,000 lines on one computer:

| Method | Time |
| --- | --- |
| Go to each line, and insert the text | 9.9 seconds |
| The same, with `Redraw = false` | 2.0 seconds |
| Read each line with `GetLine`, and write the whole text once | 0.09 seconds |
| Read the whole text with `document.Text`, and write it once | 0.02 seconds |
| Replace with a regular expression | 0.006 seconds |

## To Change the Document Only Once

1. Look for a method that does all the work, such as [`Replace`](../selection/selection_replace), [`Sort`](../document/sort), [`DeleteDuplicates`](../document/delete_duplicates), or [`BatchReplace`](../selection/batch_replace).
2. If there is none, make the new text in a variable, and write it once. See [Process Each Line (Tutorial)](tutorial_lines).
3. In a CSV document, use [`GetColumn`](../document/getcolumn) and [`SetColumn`](../document/setcolumn) instead of `GetCell` and `SetCell`.

## If Many Changes Are Necessary

```javascript
Redraw = false;
CombineHistory = true;
for( y = document.GetLines(); y >= 1; y-- ) {
	if( document.GetLine( y ).indexOf( "TODO" ) != -1 ) {
		document.selection.SetActivePoint( eePosLogical, 1, y );
		document.selection.Text = "* ";
	}
}
CombineHistory = false;
Redraw = true;
```

- [`Redraw`](../window/window_redraw) stops the drawing of the window. Set it to true at the end.
- [`CombineHistory`](../window/combine_history) puts all the changes together, so one **Undo** takes them all back.
- [`DiscardUndo`](../window/discard_undo) saves memory for very large documents, but you cannot undo the changes.

The loop starts from the last line. If a macro inserts or deletes lines, the numbers of the lines above do not change.
