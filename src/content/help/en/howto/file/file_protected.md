# To Save a File in a Protected Folder {{win}}

Windows protects some folders, such as `C:\Windows` and `C:\Program Files`. For example, the `hosts` file is in a protected folder. You can still edit and save it with EmEditor.

1. Open the file, and edit it.
2. On the **File** menu, select [**Save**](../../cmd/file/file_save).
3. When EmEditor says **You need administrator permission to save this file.**, click **Continue**.
4. When Windows asks whether to allow the change, click **Yes**.

You do not need to run EmEditor as an administrator.

## If You Cannot Save the File

- If you are not an administrator of the computer, Windows asks for the password of an administrator.
- If the file is on another computer, you need permission to change it there.
- **Controlled folder access** of Windows Security can also block EmEditor. You can allow EmEditor in the settings of Windows Security.
- To keep your changes, save the file in another folder with [**Save As**](../../cmd/file/file_save_as).

## See Also

- [To Save a File](file_save)
- [To Prevent Changes to a Document](../edit/edit_readonly)
