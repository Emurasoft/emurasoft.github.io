# Read and Write a File without Opening It (Tutorial) {{win}}

A macro can use a file that is not open in EmEditor, for example, to read a list of words or to write a log. These macros use objects of Windows, so they need the JScript engine.

## To Read a File

This macro inserts the text of a UTF-8 file at the cursor:

```javascript
#language = "JScript"
function readFile( strPath ) {
	stream = new ActiveXObject( "ADODB.Stream" );
	stream.Type = 2;
	stream.Charset = "utf-8";
	stream.Open();
	stream.LoadFromFile( strPath );
	str = stream.ReadText();
	stream.Close();
	return str;
}
document.write( readFile( "C:\\Test\\file.txt" ) );
```

For another encoding, write its name instead of `utf-8`, for example, `windows-1252` or `shift_jis`.

To use the lines one after another, write this instead of the last line:

```javascript
lines = readFile( "C:\\Test\\file.txt" ).split( /\r?\n/ );
for( i = 0; i < lines.length; i++ ) {
	if( lines[i] != "" ) {
		document.writeln( ( i + 1 ) + ": " + lines[i] );
	}
}
```

## To Write a File

This macro writes the selected text to a UTF-8 file. If the file exists, it is replaced:

```javascript
#language = "JScript"
stream = new ActiveXObject( "ADODB.Stream" );
stream.Type = 2;
stream.Charset = "utf-8";
stream.Open();
stream.WriteText( document.selection.Text );
stream.SaveToFile( "C:\\Test\\selected.txt", 2 );
stream.Close();
```

The file has a Unicode signature (BOM).

## To Add a Line to a Log

This macro adds the time and the name of the document to a log file. If the file does not exist, the macro makes it:

```javascript
#language = "JScript"
fso = new ActiveXObject( "Scripting.FileSystemObject" );
file = fso.OpenTextFile( "C:\\Test\\log.txt", 8, true, -1 );
file.WriteLine( new Date().toLocaleString() + "\t" + document.Name );
file.Close();
```

8 means to write at the end of the file, and -1 means UTF-16.

## Tips

- To check whether a file exists, use the [`FileExists` method](../shell/file_exists).
- In JavaScript, write `\\` for each backslash of a path.
- For a list of replacements, you can also [import a TSV file](../filters/import).

## See Also

- [Open, Create, and Save Files (Tutorial)](tutorial_open_save)
- [Copy a File (Tutorial)](tutorial_copyfile)
