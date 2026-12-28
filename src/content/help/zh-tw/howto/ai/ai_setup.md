# 設定 AI 功能

AI 功能預設為關閉，需要由您開啟。您需要 Anthropic、Google 或 OpenAI 等 AI 供應商的帳戶，或[自己電腦上的 AI 模型](ai_local)。{{pro}}

1. 如果您使用 `.msi` 版或可攜式版，請安裝 [ChatAI 外掛程式](https://zh-tw.emeditor.com/download-chatai/)。其他版本已包含 AI 功能。
2. 在 **AI** 功能表中，選擇 **自訂** \> [**AI 選項**](../../cmd/ai/customize_ai)。
3. 勾選 **啟用 AI**，然後按一下 **確定**。
4. 在供應商的網站上建立 API 金鑰，然後複製金鑰。如需步驟，請參閱[使用與 AI 聊天外掛程式](../plugin/plugin_chat_with_ai)。
5. 在 **AI** 功能表中，選擇 [**與 AI 聊天**](../../cmd/ai/view_chat_ai)。
6. 按一下側邊欄中的 ⚙️ 按鈕，然後選擇 **設定**。
7. 在 **AI 連線** 中選擇 **提供者**，然後將金鑰貼到 **API 金鑰** 方塊中。
8. 按一下 **測試連線**。如果測試成功，請按一下 **確定**。

供應商會依您的使用量收費。API 金鑰和 ChatGPT 或 Claude 等應用程式的訂閱是兩回事。

請勿讓他人知道您的 API 金鑰。如果金鑰被其他人看到，請在供應商的網站上刪除該金鑰，然後建立新的金鑰。

## 選擇各項功能的供應商

API 金鑰只需要輸入一次，但每項功能都有各自的供應商設定。

| 功能 | 選擇供應商的位置 |
| --- | --- |
| [與 AI 聊天](../plugin/plugin_chat_with_ai) | 「與 AI 聊天」設定中的 **AI 連線** |
| [AI 提示](../edit/edit_ai_prompt) | [**AI 提示** 頁面](../../dlg/customize/ai_list/index)上每個提示的 **供應商 1**。如果沒有設定，v26.5.3 和更早的版本會使用 OpenAI。 |
| [AI 協助寫作](../edit/edit_ai_writing) | [**AI 選項** 頁面](../../dlg/customize/ai/index)上的 **供應商** |

## 如果連線測試失敗

- 請重新複製完整的金鑰，不要包含空格。
- 請在供應商的網站上確認您的帳戶有足夠的餘額。
- 如果您的網路需要代理伺服器，請參閱[使用代理伺服器](../customize/usage_proxy)。

## 另請參閱

- [在自己的電腦上使用 AI](ai_local)
- [關閉 AI 功能](ai_off)
