# To Change the Encoding of a File

The encoding decides how the characters are saved in the file. UTF-8 is the best choice for most files.

## If the Characters Are Wrong

EmEditor opened the file in the wrong encoding. Open it again in the correct one. This does not change the file.

1. On the **File** menu, select **Reload**.
2. Select the encoding. If you do not know it, select [**Detect All**](../../cmd/file/file_reload_detect_all).

Do not save the file while the characters are wrong.

You can also double-click the encoding on the status bar.

## To Save a File in Another Encoding

1. On the **File** menu, select [**Save As**](../../cmd/file/file_save_as).
2. In the **Encoding** list, select the encoding, such as **UTF-8**.
3. In the same dialog box, you can also select the newline character: **CR+LF (Windows)**, **LF Only (UNIX)**, or **CR Only (classic Mac OS)**.
4. Click **Save**.

If the new encoding does not have some of the characters, EmEditor warns you, because these characters would be lost.

## To Convert Many Files

1. Open all the files.
2. On the **File** menu, select [**Save All with Encoding**](../../cmd/file/file_save_all_as).
3. Select the encoding, the newline character, and the folder, and click **OK**.

## To Always Use an Encoding for a File Type

1. On the **Tools** menu, select [**Properties for Current Configuration**](../../cmd/tools/customize), and open the [**File** page](../../dlg/properties/file/index).
2. To open files, select the encoding in the **Opening encoding** list. If **Detect UTF-8** or another detection is selected, EmEditor tries this first.
3. For new files, click **New Files**. For all the files that you save, click **Saving**.

## See Also

- [Supported File Types](file_types)
- [To Define Encodings](../customize/usage_code_page)
- [To Find Invisible Characters](../search/search_invisible)
- [To View or Edit a Binary File](file_binary)
