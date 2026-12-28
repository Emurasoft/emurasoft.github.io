# To View or Edit a Binary File

A binary file, such as a program or a picture, is not text. EmEditor can show each byte of it as two characters from 0 to F.

1. Open the file. If the file contains null characters, EmEditor asks how to open it. Select **Open as Binary (Hexadecimal view)**, and click **OK**.
2. If EmEditor does not ask, select **Reload** on the **File** menu, and select [**Binary (Hexadecimal View)**](../../cmd/file/file_reload_hex).

The bytes are at the left, and the same bytes as characters are at the right.

## To Find Bytes

In the [**Find** dialog box](../../dlg/find/index), type the bytes with a space between them, such as `4D 5A`. A search for the characters, such as `MZ`, does not find them.

## To Change Bytes

Type the new values, and save the file. If you insert or delete a byte, the bytes after it move, and most programs can then no longer read the file. Make a copy of the file first.

You cannot change the bytes while a very large file is open in [Fast View mode](file_fast_view).

## To See Only the Text in the File

Select **Reload** on the **File** menu, and select [**Binary (ASCII View)**](../../cmd/file/file_reload_binary).

To see the file as normal text again, select another encoding on the same menu.

## See Also

- [Supported File Types](file_types)
- [To Change the Encoding of a File](file_encoding)
- [To See the Code of a Character](../view/view_watch)
