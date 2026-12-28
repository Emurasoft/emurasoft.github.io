# 在自己的電腦上使用 AI

您可以透過 [LM Studio](https://lmstudio.ai/) 在自己的電腦上執行模型，並將它用於 AI 功能。您不需要 API 金鑰，也不需要支付使用費，而且您的文字不會傳送給 AI 供應商。{{pro}}

自己電腦上的模型適合簡短而單純的工作。它比供應商的大型模型更容易出錯，速度則取決於您的電腦。

## 準備 LM Studio

1. 從 [lmstudio.ai](https://lmstudio.ai/) 下載 LM Studio，然後進行安裝。
2. 在 **Discover** 中下載模型。請先從 40 億到 90 億個參數（4B 到 9B）的小型模型開始。
3. 載入模型。
4. 在 **Developer** 中啟動伺服器。
5. 開啟切換開關旁邊的 **設定**，然後開啟 **啟用 CORS**。如果沒有開啟，EmEditor 就無法連線。

## 將「與 AI 聊天」連線到 LM Studio

1. [開啟 AI 功能](ai_setup)，然後在 **AI** 功能表中選擇 [**與 AI 聊天**](../../cmd/ai/view_chat_ai)。
2. 按一下側邊欄中的 ⚙️ 按鈕，然後選擇 **設定**。
3. 在 **AI 連線** 中，選擇 **LM Studio/OpenAI 相容** 作為 **提供者**。將 **API 金鑰** 方塊留空。
4. 在 **AI 參數** 的 **模型** 中，選擇您的模型。如果清單中沒有該模型，請確認 **啟用 CORS** 已開啟，或選擇 **其他**，然後輸入名稱。
5. 在 **AI 連線** 中，按一下 **測試連線**。

使用此供應商時，無法使用網頁搜尋和檔案上傳。

## 將其他功能連線到 LM Studio

這些功能有各自的供應商設定。如果不變更設定，您的文字可能會傳送給其他供應商。

- **AI 提示：** 在 [**AI 提示** 頁面](../../dlg/customize/ai_list/index)上，選取您使用的所有提示，勾選 **供應商 1**，然後選擇 **LM Studio/OpenAI compatible**。
- **AI 協助寫作：** 在 [**AI 選項** 頁面](../../dlg/customize/ai/index)上，將 **供應商** 設定為 **LM Studio/OpenAI compatible**，並在 **模型** 中選擇您的模型。請使用回答前不會先思考的小型模型。其他模型的速度太慢，不適合用來顯示建議。

## 重新啟動電腦之後

在 EmEditor 中使用模型之前，請先在 LM Studio 中重新載入模型。

## 另請參閱

- [設定 AI 功能](ai_setup)
- [使用與 AI 聊天外掛程式](../plugin/plugin_chat_with_ai)
- [使用 AI 建議進行寫作](../edit/edit_ai_writing)
