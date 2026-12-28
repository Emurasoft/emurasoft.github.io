# To Watch a File That Another Program Changes

A log file changes while you read it. EmEditor can load the changes automatically.

1. Open the file.
2. On the **Tools** menu, select [**Properties for Current Configuration**](../../cmd/tools/customize), and open the [**File** page](../../dlg/properties/file/index).
3. In the **Changed by another program** list, select **Auto-reload**, and click **OK**.
4. To see the newest lines, press **Ctrl+End** (**⌘↓** on a Mac).

While the end of the file is on the screen, EmEditor keeps showing the end when new lines arrive. If you scroll up, the view stays where it is.

The setting applies to all the files of the same [configuration](../customize/config_select). For log files, you can [create a configuration](../customize/config_new).

| Setting | What EmEditor does when the file changes |
| --- | --- |
| **Ignore** | Nothing |
| **Prompt** | Asks you whether to load the changes |
| **Auto-reload** | Loads the changes, but asks you first if you changed the document |
| **Keep Locked** | Does not let other programs change the file while it is open |

## To Load the Changes Yourself

On the **File** menu, select **Reload**, and select [**Same Encoding**](../../cmd/file/file_reload).

## To Open a Large Log File at the End

In Command Prompt or Terminal, use the `/tail` option of the [command line](file_commandline):

```text
EmEditor.exe /tail "C:\Logs\server.log"
```

EmEditor opens the file in [Fast View mode](file_fast_view), and shows the last lines at once.

## See Also

- [To Show Only the Lines You Need (Filter)](../search/search_filter)
- [To Highlight Specified Words](../customize/usage_hilite)
- [To Read a Log File](file_log)
