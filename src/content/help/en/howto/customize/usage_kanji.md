# To Open a File with the Correct Encoding

If a file shows strange characters instead of text, EmEditor opened it with the wrong [encoding](../../glossary/encoding). Reload the file with the correct encoding before you edit or save it.

## To Fix a File That Shows Strange Characters

1. On the status bar, double-click the name of the encoding. You can also select **Reload** on the **File** menu.
2. Select [**Detect All**](../../cmd/file/file_reload_detect_all), or select an encoding.
3. If the text is still not correct, try another encoding.

If you edited the document, EmEditor asks before it discards your changes.

## Which Encoding to Try

| File | Encoding |
| --- | --- |
| Web pages, source code, and most new files | **UTF-8** |
| Older files from a Windows computer in the same language as yours | **System Default** |
| Older Japanese files from Windows | **Japanese (Shift JIS)** |
| Older Japanese files from UNIX or email | **Japanese (EUC)** or **Japanese (JIS)** |
| Files that some Windows programs save as "Unicode" | **UTF-16LE** |

On a Mac, **System Default** means UTF-8. Select the encoding of the language instead, such as **Western European**.

If the encoding is not in the menu, open the [**File Encodings** page](../../dlg/customize/encodings/index) of the **Customize** dialog box, and select its check box.

## To Always Open Files with the Correct Encoding

1. On the **Tools** menu, select **Properties for Current Configuration**, and open the [**File** page](../../dlg/properties/file/index).
2. In the **Opening encoding** list, select the encoding that you use most.
3. To let EmEditor recognize other files, select the **Detect UTF-8** check box. If you open files in many encodings, also select **Detect all**. EmEditor can be wrong when a file is very small.

## To Save a File in Another Encoding

On the **File** menu, select [**Save As**](../../cmd/file/file_save_as), and select an encoding in the **Encoding** list.

## See Also

- [Encoding prompts](../../dlg/encoding_prompts/index)
- [**File** page](../../dlg/properties/file/index)
