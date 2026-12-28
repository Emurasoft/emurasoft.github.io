# To Use the Settings of a Project (EditorConfig)

A project can have a file with the name `.editorconfig`. It defines settings such as the indent, so that everybody who works on the project uses the same settings. EmEditor reads this file automatically. {{pro}}

For example, this file sets an indent of four spaces for all the files, and tabs for Makefiles:

```ini
root = true

[*]
indent_style = space
indent_size = 4
charset = utf-8
trim_trailing_whitespace = true

[Makefile]
indent_style = tab
```

1. Create a file with the name `.editorconfig` in the top folder of the project.
2. Type the settings, and save the file.
3. Open a file of the project.

EmEditor tells you when it uses an `.editorconfig` file. The settings of this file come before the settings of the configuration.

On a Mac, EmEditor needs your permission to read the folder. On the **File** menu, select **Allow .editorconfig in This Folder**.

## To Turn This Off

1. On the **Tools** menu, select [**Customize**](../../cmd/tools/common_settings), and open the [**Edit** page](../../dlg/customize/edit/index).
2. Clear **Use .editorconfig**, and click **OK**.

## See Also

- [EditorConfig](https://editorconfig.org/)
- [To Change the Indentation](../edit/edit_tab)
- [To Change the Encoding of a File](../file/file_encoding)
