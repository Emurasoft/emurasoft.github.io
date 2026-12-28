# 關閉 AI 功能

AI 功能預設為關閉，需要由您開啟。只有在您使用 AI 功能期間，EmEditor 才會將文字傳送給 AI 供應商。例如，開啟輸入建議後，當您暫停輸入時，EmEditor 會傳送游標附近的文字。

## 只為自己關閉

1. 在 **AI** 功能表中，選擇 **自訂** \> [**AI 選項**](../../cmd/ai/customize_ai)。
2. 取消勾選 **啟用 AI**，然後按一下 **確定**。

這樣其他 AI 應用程式也無法再使用 EmEditor。若只要阻止這些應用程式，請改為取消勾選 **啟用 MCP 伺服器**。

若只要停止輸入時的建議，請在 **AI** 功能表中取消勾選 [**AI 協助寫作**](../../cmd/ai/ai_assisted_writing)。這只會套用到目前的組態。

## 為電腦的所有使用者關閉 {{win}}

您需要系統管理員權限。

1. 在 **工具** 功能表中選擇 [**自訂**](../../cmd/tools/common_settings)，然後開啟 [**AI 選項** 頁面](../../dlg/customize/ai/index)。
2. 按一下 **停用 AI（每臺電腦）**。

之後，任何人都無法在這台電腦上開啟 AI 功能。若要重新允許使用，請在同一個頁面上按一下 **啟用 AI（每臺電腦）**。

如果您管理多台電腦，也可以改為在登錄中設定此值。設定此值後，此頁面上的按鈕將無法使用。若要重新允許使用 AI 功能，請刪除此值。

```text
HKEY_LOCAL_MACHINE\Software\Policies\Emurasoft\EmEditor
DisableAIAdmin = REG_DWORD 1
```

## 另請參閱

- [設定 AI 功能](ai_setup)
- [EmEditor MCP 伺服器](../mcp/index)
