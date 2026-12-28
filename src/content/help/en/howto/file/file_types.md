# Supported File Types

EmEditor opens any text file, such as `.txt`, `.log`, `.csv`, `.html`, and source code, of any size up to 16 TB.

## Encodings

EmEditor supports UTF-8, UTF-16LE, UTF-16BE, UTF-7, and all the other encodings that are available on the computer, such as Western European, Japanese (Shift-JIS), Chinese Simplified (GBK), and Korean. To change the list of encodings, see [To Define Encodings](../customize/usage_code_page).

## Newline Characters

A file can use CR+LF (Windows), LF (Linux and macOS), or CR. A file can also have more than one type of newline character.

## Binary Files

To see a file that is not text, select **Reload** on the **File** menu, and then select [**Binary (Hexadecimal View)**](../../cmd/file/file_reload_hex) or [**Binary (ASCII View)**](../../cmd/file/file_reload_binary). To find or change bytes, see [To View or Edit a Binary File](file_binary).

EmEditor does not show the contents of Word, Excel, or PDF files.

## Notes

- If you open a file that contains [null characters](../../glossary/nullcharacter) as text, EmEditor replaces them with spaces. EmEditor warns you about this if **Prompt if a null character is found** is selected on the [**File** page](../../dlg/properties/file/index) of the properties. To keep the null characters, open the file in a binary view.
- If some characters are shown as boxes, select a [font](../view/view_font) that supports the language.
- The cursor can move in an unexpected way in languages that are written from right to left, such as Arabic and Hebrew.

## See Also

- [To Change the Encoding of a File](file_encoding)
- [To Open and Edit Very Large Files in Fast View Mode](file_fast_view)
- [To View or Edit a Binary File](file_binary)
