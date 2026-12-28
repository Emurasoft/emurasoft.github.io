# To Turn Off the AI Features

The AI features are off until you turn them on. EmEditor sends text to an AI provider only while you use them. For example, while the suggestions are on, EmEditor sends the text near the cursor when you pause.

## To Turn Them Off for Yourself

1. On the **AI** menu, select **Customize** \> [**AI Options**](../../cmd/ai/customize_ai).
2. Clear **Enable AI**, and click **OK**.

This also stops other AI apps from using EmEditor. To stop only these apps, clear **Enable MCP Server** instead.

To stop only the suggestions while you type, clear [**AI-Assisted Writing**](../../cmd/ai/ai_assisted_writing) on the **AI** menu. This applies only to the current configuration.

## To Turn Them Off for All Users of a Computer {{win}}

You need administrator rights.

1. On the **Tools** menu, select [**Customize**](../../cmd/tools/common_settings), and open the [**AI Options** page](../../dlg/customize/ai/index).
2. Click **Disable AI (per computer)**.

Nobody can then turn on the AI features on this computer. To allow them again, click **Enable AI (per computer)** on the same page.

If you manage many computers, you can set this value in the registry instead. While it is set, the button on this page is not available. To allow the AI features again, delete the value.

```text
HKEY_LOCAL_MACHINE\Software\Policies\Emurasoft\EmEditor
DisableAIAdmin = REG_DWORD 1
```

## See Also

- [To Set Up the AI Features](ai_setup)
- [EmEditor MCP Servers](../mcp/index)
